import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

type Condition = 'ED' | 'PE' | null;

interface AppState {
  condition: Condition;
  setCondition: (c: Condition) => void;
  answers: Record<number, any>;
  setAnswer: (id: number, value: any) => void;
  isSubscribed: boolean;
  setSubscribed: (s: boolean) => void;
  userName: string;
  submitAssessment: () => Promise<void>;
  updateSubscription: (subscribed: boolean) => Promise<void>;
  completeOnboarding: () => void;
  currentDay: number;
  completedDays: number[];
  completeDay: (day: number) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user, createUser, updateUser, completeDay: authCompleteDay } = useAuth();
  
  const [condition, setCondition] = useState<Condition>(null);
  const [answers, setAnswers] = useState<Record<number, any>>({});

  useEffect(() => {
    if (user) {
      setCondition(user.condition || null);
    }
  }, [user]);

  const setAnswer = (id: number, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const submitAssessment = async () => {
    if (!condition) return;
    localStorage.setItem('primemen_answers', JSON.stringify({ condition, answers }));
  };

  const completeOnboarding = () => {
    if (condition) {
      createUser(condition);
    }
  };

  const updateSubscription = async (subscribed: boolean) => {
    updateUser({ isSubscribed: subscribed });
  };

  const completeDay = (day: number) => {
    authCompleteDay(day);
  };

  const isSubscribed = user?.isSubscribed || false;
  const userName = user?.name || 'User';
  const currentDay = user?.currentDay || 1;
  const completedDays = user?.completedDays || [];

  return (
    <AppContext.Provider value={{ 
      condition, 
      setCondition, 
      answers, 
      setAnswer, 
      isSubscribed,
      setSubscribed: (s: boolean) => updateUser({ isSubscribed: s }),
      userName,
      submitAssessment,
      updateSubscription,
      completeOnboarding,
      currentDay,
      completedDays,
      completeDay,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
