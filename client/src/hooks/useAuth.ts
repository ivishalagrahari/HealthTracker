import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function useAuth() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    queryFn: async () => {
      try {
        const data = await apiRequest('GET', '/api/auth/user');
        return data;
      } catch (error: any) {
        if (error?.status === 401) {
          // Retry once on 401
          await new Promise(resolve => setTimeout(resolve, 500));
          return apiRequest('GET', '/api/auth/user');
        }
        throw error;
      }
    },
    retry: 1,
    retryDelay: 500,
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}
