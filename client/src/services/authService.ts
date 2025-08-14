import axios, { AxiosResponse } from 'axios';
import { User, AuthResponse, LoginCredentials, RegisterData } from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class AuthService {
  private token: string | null = null;

  constructor() {
    // Configurar interceptor para adicionar token automaticamente
    axios.interceptors.request.use(
      (config) => {
        if (this.token) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Interceptor para lidar com respostas de erro
    axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          const refreshToken = localStorage.getItem('refreshToken');
          if (refreshToken) {
            try {
              const newToken = await this.refreshToken(refreshToken);
              this.setAuthToken(newToken);
              localStorage.setItem('token', newToken);
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return axios(originalRequest);
            } catch (refreshError) {
              // Refresh falhou, redirecionar para login
              this.clearAuth();
              window.location.href = '/login';
            }
          } else {
            this.clearAuth();
            window.location.href = '/login';
          }
        }

        return Promise.reject(error);
      }
    );
  }

  setAuthToken(token: string | null): void {
    this.token = token;
  }

  clearAuth(): void {
    this.token = null;
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await axios.post(
      `${API_URL}/auth/login`,
      credentials
    );
    return response.data;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await axios.post(
      `${API_URL}/auth/register`,
      data
    );
    return response.data;
  }

  async refreshToken(refreshToken: string): Promise<string> {
    const response: AxiosResponse<{ token: string }> = await axios.post(
      `${API_URL}/auth/refresh`,
      { refreshToken }
    );
    return response.data.token;
  }

  async getCurrentUser(): Promise<User> {
    const response: AxiosResponse<User> = await axios.get(
      `${API_URL}/users/profile`
    );
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response: AxiosResponse<User> = await axios.put(
      `${API_URL}/users/profile`,
      data
    );
    return response.data;
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await axios.put(`${API_URL}/users/password`, {
      currentPassword,
      newPassword,
    });
  }

  async requestPasswordReset(email: string): Promise<void> {
    await axios.post(`${API_URL}/auth/forgot-password`, { email });
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await axios.post(`${API_URL}/auth/reset-password`, {
      token,
      newPassword,
    });
  }

  async verifyEmail(token: string): Promise<void> {
    await axios.post(`${API_URL}/auth/verify-email`, { token });
  }

  async resendVerificationEmail(): Promise<void> {
    await axios.post(`${API_URL}/auth/resend-verification`);
  }
}

export const authService = new AuthService();