// src/services/api.service.ts
// Servicio genérico para llamadas a la API

import { getHeaders } from '../config/api';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export class ApiService {
  private static token: string | null = null;

  static setToken(token: string | null) {
    this.token = token;
  }

  static getToken(): string | null {
    return this.token;
  }

  private static async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        response.status,
        errorData.message || errorData.detail || 'Error en la petición'
      );
    }

    // Si es 204 No Content, no hay body
    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  static async get<T>(url: string): Promise<T> {
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(this.token || undefined),
    });

    return this.handleResponse<T>(response);
  }

  static async post<T>(url: string, data: unknown): Promise<T> {
    const response = await fetch(url, {
      method: 'POST',
      headers: getHeaders(this.token || undefined),
      body: JSON.stringify(data),
    });

    return this.handleResponse<T>(response);
  }

  static async put<T>(url: string, data: unknown): Promise<T> {
    const response = await fetch(url, {
      method: 'PUT',
      headers: getHeaders(this.token || undefined),
      body: JSON.stringify(data),
    });

    return this.handleResponse<T>(response);
  }

  static async patch<T>(url: string, data: unknown): Promise<T> {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: getHeaders(this.token || undefined),
      body: JSON.stringify(data),
    });

    return this.handleResponse<T>(response);
  }

  static async delete<T>(url: string): Promise<T> {
    const response = await fetch(url, {
      method: 'DELETE',
      headers: getHeaders(this.token || undefined),
    });

    return this.handleResponse<T>(response);
  }
}
