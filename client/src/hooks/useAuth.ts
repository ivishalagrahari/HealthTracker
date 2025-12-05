import { useApp } from "@/lib/app-context";

export function useAuth() {
  const { user, isLoading, isAuthenticated, logout } = useApp();
  
  return {
    user,
    isLoading,
    isAuthenticated,
    logout,
  };
}
