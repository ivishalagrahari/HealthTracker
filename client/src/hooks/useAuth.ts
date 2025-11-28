import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function useAuth() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    queryFn: async () => {
      try {
        const res = await fetch('/api/auth/user', {
          credentials: 'include'
        });
        
        // Return null on 401 instead of throwing (graceful handling)
        if (res.status === 401) {
          return null;
        }
        
        if (!res.ok) {
          throw new Error(`Auth failed: ${res.status}`);
        }
        
        return await res.json();
      } catch (error) {
        console.error("Auth error:", error);
        return null;
      }
    },
    retry: 0,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}
