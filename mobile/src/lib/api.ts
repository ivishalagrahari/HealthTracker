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
  condition: 'ED' | 'PE' | null;
  isSubscribed: boolean;
  subscriptionDate: string | null;
  completedDays: number[];
}

export interface Assessment {
  id: number;
  condition: string;
  answers: Record<string, any>;
}

export interface DayProgress {
  currentDay: number;
  completedDays: number[];
}

export const authApi = {
  getUser: () => api.get<User>('/api/auth/user'),
};

export const userApi = {
  getCurrentDay: () => api.get<DayProgress>('/api/user/current-day'),
  completeDay: (day: number) => api.post('/api/day/complete', { day }),
};

export const assessmentApi = {
  submit: (data: { condition: string; answers: Record<string, any> }) =>
    api.post('/api/assessments', data),
  getLatest: () => api.get<Assessment>('/api/assessments/latest'),
};

export const paymentApi = {
  createOrder: (amount: number) => api.post('/api/payments/order', { amount }),
  verify: (data: { orderId: string; paymentId: string; signature: string }) =>
    api.post('/api/payments/verify', data),
};
