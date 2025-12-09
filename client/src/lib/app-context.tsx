import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';

type Condition = 'ED' | 'PE' | null;

interface LocalUser {
  id: string;
  name: string;
  condition: Condition;
  isSubscribed: boolean;
  completedDays: number[];
  currentDay: number;
  streak: number;
  confidenceScore: number;
}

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
  completeOnboarding: (overrideCondition?: Condition) => void;
  currentDay: number;
  completedDays: number[];
  completeDay: (day: number) => void;
  user: LocalUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  logout: () => void;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
}

const STORAGE_KEY = 'primemen_user';

function generateUsername(): string {
  const adjectives = ['Strong', 'Brave', 'Focused', 'Calm', 'Wise', 'Bold', 'Swift', 'Steady'];
  const nouns = ['Phoenix', 'Eagle', 'Lion', 'Wolf', 'Tiger', 'Hawk', 'Bear', 'Falcon'];
  const number = Math.floor(Math.random() * 999) + 1;
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  return `${adj}_${noun}_${number}`;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [condition, setCondition] = useState<Condition>(null);
  const [answers, setAnswers] = useState<Record<number, any>>({});

  useEffect(() => {
    const loadUser = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsedUser = JSON.parse(saved);
          setUser(parsedUser);
          setCondition(parsedUser.condition || null);
        }
      } catch (error) {
        console.error("Error loading user:", error);
      }
      setIsLoading(false);
    };
    loadUser();
  }, []);

  const saveUser = useCallback((userData: LocalUser) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
  }, []);

  const setAnswer = (id: number, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const submitAssessment = async () => {
    if (!condition) return;
    localStorage.setItem('primemen_answers', JSON.stringify({ condition, answers }));
  };

  const completeOnboarding = useCallback((overrideCondition?: Condition) => {
    const finalCondition = overrideCondition || condition;
    if (finalCondition) {
      const newUser: LocalUser = {
        id: 'user-' + Date.now(),
        name: generateUsername(),
        condition: finalCondition,
        isSubscribed: false, // Free plan with ads by default
        completedDays: [],
        currentDay: 1,
        streak: 0,
        confidenceScore: 0,
      };
      saveUser(newUser);
      setCondition(finalCondition);
    }
  }, [condition, saveUser]);

  const updateSubscription = async (subscribed: boolean) => {
    if (user) {
      saveUser({ ...user, isSubscribed: subscribed });
    }
  };

  const completeDay = useCallback((day: number) => {
    if (user && !user.completedDays.includes(day)) {
      const newCompletedDays = [...user.completedDays, day];
      saveUser({
        ...user,
        completedDays: newCompletedDays,
        currentDay: newCompletedDays.length + 1,
        streak: user.streak + 1,
        confidenceScore: Math.min(100, user.confidenceScore + 3),
      });
    }
  }, [user, saveUser]);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setCondition(null);
    setAnswers({});
  }, []);

  const login = useCallback((email: string, password: string): boolean => {
    // Check if user exists in localStorage (simple demo auth)
    const savedUsers = localStorage.getItem('primemen_users');
    if (savedUsers) {
      const users = JSON.parse(savedUsers);
      const foundUser = users.find((u: any) => u.email === email && u.password === password);
      if (foundUser) {
        const localUser: LocalUser = {
          id: foundUser.id,
          name: foundUser.name,
          condition: foundUser.condition || null,
          isSubscribed: foundUser.isSubscribed || false,
          completedDays: foundUser.completedDays || [],
          currentDay: foundUser.currentDay || 1,
          streak: foundUser.streak || 0,
          confidenceScore: foundUser.confidenceScore || 0,
        };
        saveUser(localUser);
        setCondition(foundUser.condition || null);
        return true;
      }
    }
    return false;
  }, [saveUser]);

  const signup = useCallback((name: string, email: string, password: string): boolean => {
    // Check if email already exists
    const savedUsers = localStorage.getItem('primemen_users');
    const users = savedUsers ? JSON.parse(savedUsers) : [];
    
    if (users.find((u: any) => u.email === email)) {
      return false; // Email exists
    }
    
    // Create new user
    const newUserData = {
      id: 'user-' + Date.now(),
      email,
      password,
      name,
      condition: null,
      isSubscribed: false,
      completedDays: [],
      currentDay: 1,
      streak: 0,
      confidenceScore: 0,
    };
    
    users.push(newUserData);
    localStorage.setItem('primemen_users', JSON.stringify(users));
    
    // Auto-login after signup
    const localUser: LocalUser = {
      id: newUserData.id,
      name: newUserData.name,
      condition: null,
      isSubscribed: false,
      completedDays: [],
      currentDay: 1,
      streak: 0,
      confidenceScore: 0,
    };
    saveUser(localUser);
    return true;
  }, [saveUser]);

  const isSubscribed = user?.isSubscribed || false;
  const userName = user?.name || 'User';
  const currentDay = user?.currentDay || 1;
  const completedDays = user?.completedDays || [];
  const isAuthenticated = !!user;

  return (
    <AppContext.Provider value={{ 
      condition, 
      setCondition, 
      answers, 
      setAnswer, 
      isSubscribed,
      setSubscribed: (s: boolean) => user && saveUser({ ...user, isSubscribed: s }),
      userName,
      submitAssessment,
      updateSubscription,
      completeOnboarding,
      currentDay,
      completedDays,
      completeDay,
      user,
      isLoading,
      isAuthenticated,
      logout,
      login,
      signup,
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
