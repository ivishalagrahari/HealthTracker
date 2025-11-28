import React, { createContext, useContext, useState, ReactNode } from 'react';

type Condition = 'ED' | 'PE' | null;

interface AppState {
  condition: Condition;
  setCondition: (c: Condition) => void;
  answers: Record<number, any>;
  setAnswer: (id: number, value: any) => void;
  isSubscribed: boolean;
  setSubscribed: (s: boolean) => void;
  userName: string;
  setUserName: (n: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [condition, setCondition] = useState<Condition>(null);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isSubscribed, setSubscribed] = useState(false);
  const [userName, setUserName] = useState('User');

  const setAnswer = (id: number, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  return (
    <AppContext.Provider value={{ 
      condition, 
      setCondition, 
      answers, 
      setAnswer, 
      isSubscribed, 
      setSubscribed,
      userName,
      setUserName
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