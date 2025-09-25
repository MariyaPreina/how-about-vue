import { defineStore } from 'pinia';
import type { LoginCredentials, AuthState, User } from '../types';

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null
  }),

  actions: {
    async login(
      credentials: LoginCredentials
    ): Promise<{ success: boolean; message: string }> {
      this.loading = true;
      this.error = null;

      try {
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (
          credentials.email === 'user@example.com' &&
          credentials.password === 'password'
        ) {
          const user: User = {
            id: 1,
            email: credentials.email,
            name: 'Test User'
          };

          this.isAuthenticated = true;
          this.user = user;
          this.loading = false;

          return { success: true, message: 'Успеx' };
        } else {
          this.loading = false;
          this.error = 'Неверные учетные данные';
          return { success: false, message: 'Отказано' };
        }
      } catch (error) {
        this.loading = false;
        this.error = 'Произошла ошибка при авторизации';
        return { success: false, message: 'Ошибка сервера' };
      }
    }
  }
});
