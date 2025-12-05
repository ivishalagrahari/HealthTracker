import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import { authApi, userApi, User, DayProgress } from './api';

interface AppContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  currentDay: number;
  completedDays: number[];
  streak: number;
  badges: string[];
  confidenceScore: number;
  isSubscribed: boolean;
  subscriptionPlan: 'monthly' | 'quarterly' | null;
  condition: 'ED' | 'PE' | 'BOTH' | null;
  isAppLocked: boolean;
  passcodeEnabled: boolean;
  refreshUser: () => Promise<void>;
  refreshProgress: () => Promise<void>;
  setUser: (user: User | null) => void;
  setCondition: (condition: 'ED' | 'PE' | 'BOTH') => void;
  completeOnboarding: (condition: 'ED' | 'PE' | 'BOTH') => Promise<void>;
  setAppLocked: (locked: boolean) => void;
  setPasscodeEnabled: (enabled: boolean) => void;
  unlockApp: (passcode: string) => Promise<boolean>;
  setPasscode: (passcode: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const FREE_TRIAL_DAYS = 3;

export const FREE_TRIAL_EXERCISES = {
  kegel: 3,
  breathing: 1,
  yoga: 1,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentDay, setCurrentDay] = useState(1);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [streak, setStreak] = useState(0);
  const [badges, setBadges] = useState<string[]>([]);
  const [confidenceScore, setConfidenceScore] = useState(0);
  const [isAppLocked, setAppLocked] = useState(false);
  const [passcodeEnabled, setPasscodeEnabled] = useState(false);
  const [localCondition, setLocalCondition] = useState<'ED' | 'PE' | 'BOTH' | null>(null);

  const refreshUser = async () => {
    const result = await authApi.getUser();
    if (result.data) {
      setUser(result.data);
      setCompletedDays(result.data.completedDays || []);
      setStreak(result.data.streak || 0);
      setBadges(result.data.badges || []);
      setConfidenceScore(result.data.confidenceScore || 0);
      if (result.data.condition) {
        setLocalCondition(result.data.condition);
      }
    }
  };

  const setCondition = (condition: 'ED' | 'PE' | 'BOTH') => {
    setLocalCondition(condition);
  };

  const completeOnboarding = async (condition: 'ED' | 'PE' | 'BOTH') => {
    const tempUser: User = {
      id: 'temp-' + Date.now(),
      name: generateAnonymousUsername(),
      condition: condition,
      isSubscribed: false,
      subscriptionPlan: null,
      completedDays: [],
      streak: 0,
      badges: [],
      confidenceScore: 0,
    };
    setUser(tempUser);
    setLocalCondition(condition);
    await SecureStore.setItemAsync('userCondition', condition);
  };

  const refreshProgress = async () => {
    const result = await userApi.getCurrentDay();
    if (result.data) {
      setCurrentDay(result.data.currentDay);
      setCompletedDays(result.data.completedDays);
      setStreak(result.data.streak || 0);
    }
  };

  const unlockApp = async (passcode: string): Promise<boolean> => {
    const savedPasscode = await SecureStore.getItemAsync('appPasscode');
    if (savedPasscode === passcode) {
      setAppLocked(false);
      return true;
    }
    return false;
  };

  const setPasscode = async (passcode: string): Promise<void> => {
    await SecureStore.setItemAsync('appPasscode', passcode);
    setPasscodeEnabled(true);
  };

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      
      const savedPasscode = await SecureStore.getItemAsync('appPasscode');
      if (savedPasscode) {
        setPasscodeEnabled(true);
        setAppLocked(true);
      }

      const savedCondition = await SecureStore.getItemAsync('userCondition');
      if (savedCondition) {
        setLocalCondition(savedCondition as 'ED' | 'PE' | 'BOTH');
        const tempUser: User = {
          id: 'local-user',
          name: generateAnonymousUsername(),
          condition: savedCondition as 'ED' | 'PE' | 'BOTH',
          isSubscribed: false,
          subscriptionPlan: null,
          completedDays: [],
          streak: 0,
          badges: [],
          confidenceScore: 0,
        };
        setUser(tempUser);
      }
      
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
    streak,
    badges,
    confidenceScore,
    isSubscribed: user?.isSubscribed || false,
    subscriptionPlan: user?.subscriptionPlan || null,
    condition: localCondition || user?.condition || null,
    isAppLocked,
    passcodeEnabled,
    refreshUser,
    refreshProgress,
    setUser,
    setCondition,
    completeOnboarding,
    setAppLocked,
    setPasscodeEnabled,
    unlockApp,
    setPasscode,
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

export function generateAnonymousUsername(): string {
  const adjectives = ['Strong', 'Brave', 'Focused', 'Calm', 'Wise', 'Bold', 'Swift', 'Steady'];
  const nouns = ['Phoenix', 'Eagle', 'Lion', 'Wolf', 'Tiger', 'Hawk', 'Bear', 'Falcon'];
  const number = Math.floor(Math.random() * 999) + 1;
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  return `${adj}_${noun}_${number}`;
}
