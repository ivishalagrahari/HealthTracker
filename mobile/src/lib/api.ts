import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

const API_URL = Constants.expoConfig?.extra?.apiUrl || 'http://localhost:5000';

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async getHeaders(): Promise<HeadersInit> {
    const token = await SecureStore.getItemAsync('authToken');
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'GET',
        headers: await this.getHeaders(),
        credentials: 'include',
      });

      if (!response.ok) {
        const error = await response.json();
        return { error: error.message || 'Request failed' };
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      return { error: 'Network error' };
    }
  }

  async post<T>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        headers: await this.getHeaders(),
        credentials: 'include',
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const error = await response.json();
        return { error: error.message || 'Request failed' };
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      return { error: 'Network error' };
    }
  }
}

export const api = new ApiClient(API_URL);

export interface User {
  id: string;
  username: string;
  name: string;
  condition: 'ED' | 'PE' | 'BOTH' | null;
  isSubscribed: boolean;
  subscriptionPlan: 'monthly' | 'quarterly' | null;
  subscriptionDate: string | null;
  completedDays: number[];
  streak: number;
  badges: string[];
  confidenceScore: number;
}

export interface Assessment {
  id: number;
  condition: string;
  answers: Record<string, any>;
}

export interface DayProgress {
  currentDay: number;
  completedDays: number[];
  streak: number;
}

export interface CommunityPost {
  id: string;
  username: string;
  content: string;
  category: 'ED' | 'PE' | 'SUCCESS' | 'ASK_DOCTOR';
  likes: number;
  comments: number;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const authApi = {
  getUser: () => api.get<User>('/api/auth/user'),
  login: (credentials: { email: string; password: string }) => 
    api.post('/api/auth/login', credentials),
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/api/auth/register', data),
};

export const userApi = {
  getCurrentDay: () => api.get<DayProgress>('/api/user/current-day'),
  completeDay: (day: number) => api.post('/api/day/complete', { day }),
  updateProfile: (data: Partial<User>) => api.post('/api/user/profile', data),
  getStreak: () => api.get<{ streak: number; badges: string[] }>('/api/user/streak'),
};

export const assessmentApi = {
  submit: (data: { condition: string; answers: Record<string, any> }) =>
    api.post('/api/assessments', data),
  getLatest: () => api.get<Assessment>('/api/assessments/latest'),
};

export const communityApi = {
  getPosts: (category?: string) => 
    api.get<CommunityPost[]>(`/api/community/posts${category ? `?category=${category}` : ''}`),
  createPost: (data: { content: string; category: string }) =>
    api.post('/api/community/posts', data),
  likePost: (postId: string) => api.post(`/api/community/posts/${postId}/like`, {}),
};

export const chatApi = {
  sendMessage: (message: string) => 
    api.post<ChatMessage>('/api/chat/message', { message }),
  getHistory: () => api.get<ChatMessage[]>('/api/chat/history'),
};

export const paymentApi = {
  createOrder: (plan: 'monthly' | 'quarterly') => 
    api.post('/api/payments/order', { plan }),
  verify: (data: { orderId: string; paymentId: string; signature: string }) =>
    api.post('/api/payments/verify', data),
};

export const SUBSCRIPTION_PLANS = {
  monthly: {
    id: 'monthly',
    name: '1 Month',
    price: 99,
    duration: '1 Month',
    savings: null,
  },
  quarterly: {
    id: 'quarterly',
    name: '3 Months',
    price: 199,
    duration: '3 Months',
    savings: '33%',
    popular: true,
  },
};
