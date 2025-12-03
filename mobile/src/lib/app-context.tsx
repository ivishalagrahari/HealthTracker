import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi, userApi, User, DayProgress } from './api';

interface AppContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  currentDay: number;
  completedDays: number[];
  isSubscribed: boolean;
  condition: 'ED' | 'PE' | null;
  refreshUser: () => Promise<void>;
  refreshProgress: () => Promise<void>;
  setUser: (user: User | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const FREE_TRIAL_DAYS = 3;

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentDay, setCurrentDay] = useState(1);
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  const refreshUser = async () => {
    const result = await authApi.getUser();
    if (result.data) {
      setUser(result.data);
      setCompletedDays(result.data.completedDays || []);
    }
  };

  const refreshProgress = async () => {
    const result = await userApi.getCurrentDay();
    if (result.data) {
      setCurrentDay(result.data.currentDay);
      setCompletedDays(result.data.completedDays);
    }
  };

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      await refreshUser();
      await refreshProgress();
      setIsLoading(false);
    };
    init();
  }, []);

  const value: AppContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    currentDay,
    completedDays,
    isSubscribed: user?.isSubscribed || false,
    condition: user?.condition || null,
    refreshUser,
    refreshProgress,
    setUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export { FREE_TRIAL_DAYS };
