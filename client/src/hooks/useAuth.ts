import { useState, useEffect } from "react";

interface LocalUser {
  id: string;
  name: string;
  condition: 'ED' | 'PE' | null;
  isSubscribed: boolean;
  completedDays: number[];
  currentDay: number;
  streak: number;
  confidenceScore: number;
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

export function useAuth() {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setUser(JSON.parse(saved));
        }
      } catch (error) {
        console.error("Error loading user:", error);
      }
      setIsLoading(false);
    };
    loadUser();
  }, []);

  const saveUser = (userData: LocalUser) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
  };

  const createUser = (condition: 'ED' | 'PE') => {
    const newUser: LocalUser = {
      id: 'user-' + Date.now(),
      name: generateUsername(),
      condition,
      isSubscribed: false,
      completedDays: [],
      currentDay: 1,
      streak: 0,
      confidenceScore: 0,
    };
    saveUser(newUser);
    return newUser;
  };

  const updateUser = (updates: Partial<LocalUser>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      saveUser(updatedUser);
    }
  };

  const completeDay = (day: number) => {
    if (user && !user.completedDays.includes(day)) {
      const newCompletedDays = [...user.completedDays, day];
      updateUser({
        completedDays: newCompletedDays,
        currentDay: newCompletedDays.length + 1,
        streak: user.streak + 1,
        confidenceScore: Math.min(100, user.confidenceScore + 3),
      });
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    createUser,
    updateUser,
    completeDay,
    logout,
  };
}
