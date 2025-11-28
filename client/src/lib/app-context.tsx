import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from './queryClient';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from './authUtils';
import type { User } from '@shared/schema';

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
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const [condition, setCondition] = useState<Condition>(null);
  const [answers, setAnswers] = useState<Record<number, any>>({});

  useEffect(() => {
    if (user) {
      setCondition((user as any).condition || null);
    }
  }, [user]);

  const setAnswer = (id: number, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const submitAssessment = async () => {
    if (!condition) return;
    
    try {
      await apiRequest('POST', '/api/assessments', {
        condition,
        answers,
      });

      await apiRequest('PATCH', '/api/user/profile', { condition });

      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
    } catch (error: any) {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Session expired",
          description: "Please log in again",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
      }
    }
  };

  const updateSubscription = async (subscribed: boolean) => {
    try {
      await apiRequest('PATCH', '/api/user/profile', { isSubscribed: subscribed });

      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
    } catch (error: any) {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Session expired",
          description: "Please log in again",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
      }
    }
  };

  const isSubscribed = (user as any)?.isSubscribed || false;
  const userName = (user as any)?.name || 'User';

  return (
    <AppContext.Provider value={{ 
      condition, 
      setCondition, 
      answers, 
      setAnswer, 
      isSubscribed,
      setSubscribed: (s: boolean) => {}, // Legacy - use updateSubscription instead
      userName,
      submitAssessment,
      updateSubscription,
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
