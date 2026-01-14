// src/services/auth.service.ts
// Servicio para autenticación

import { buildUrl, API_ENDPOINTS } from '../config/api';
import { isUsingMockData } from '../config/app.config';
import { mockLogin, MOCK_USER_PROFILE } from '../data/mockUsers';
import { ApiService } from './api.service';
import type { AuthResponse, LoginCredentials, RegisterData, UserProfile } from '../types';

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Si estamos usando datos mock, retornar datos de ejemplo
    if (isUsingMockData()) {
      return mockLogin(credentials.username, credentials.password);
    }
    
    // Si no, usar la API real
    const url = buildUrl(API_ENDPOINTS.AUTH.LOGIN);
    const response = await ApiService.post<AuthResponse>(url, credentials);
    
    // Guardar token en el servicio
    if (response.access) {
      ApiService.setToken(response.access);
    }
    
    return response;
  }

  static async register(data: RegisterData): Promise<AuthResponse> {
    const url = buildUrl(API_ENDPOINTS.AUTH.REGISTER);
    const response = await ApiService.post<AuthResponse>(url, data);
    
    if (response.access) {
      ApiService.setToken(response.access);
    }
    
    return response;
  }

  static async logout(): Promise<void> {
    const url = buildUrl(API_ENDPOINTS.AUTH.LOGOUT);
    await ApiService.post<void>(url, {});
    ApiService.setToken(null);
  }

  static async getProfile(): Promise<UserProfile> {
    if (isUsingMockData()) {
      // Simular delay
      await new Promise(resolve => setTimeout(resolve, 400));
      return MOCK_USER_PROFILE;
    }
    
    const url = buildUrl(API_ENDPOINTS.AUTH.PROFILE);
    return ApiService.get<UserProfile>(url);
  }

  static async updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
    if (isUsingMockData()) {
      await new Promise(resolve => setTimeout(resolve, 600));
      return { ...MOCK_USER_PROFILE, ...data };
    }
    
    const url = buildUrl(API_ENDPOINTS.AUTH.PROFILE);
    return ApiService.put<UserProfile>(url, data);  // Cambio: put en lugar de patch
  }
}
