// src/config/api.ts
// Configuración de la API del backend de la Clínica Torres

import { APP_CONFIG } from './app.config';

// URL base de la API (se obtiene desde la configuración)
export const API_BASE_URL = APP_CONFIG.apiBaseUrl;

// Endpoints principales
export const API_ENDPOINTS = {
  // Autenticación - Rutas corregidas para Django backend
  AUTH: {
    LOGIN: '/auth/login/',          // Cambio: era /users/login/
    REGISTER: '/auth/register/',    // Cambio: era /users/register/
    LOGOUT: '/auth/logout/',        // No existe en backend pero lo dejamos
    PROFILE: '/profiles/me/',       // Cambio: era /users/profile/
  },
  
  // Historias Clínicas
  MEDICAL_RECORDS: {
    LIST: '/medical-records/',
    DETAIL: (id: string) => `/medical-records/${id}/`,
    CREATE: '/medical-records/',
    UPDATE: (id: string) => `/medical-records/${id}/`,
    DELETE: (id: string) => `/medical-records/${id}/`,
    COMPLETE: (id: string) => `/medical-records/${id}/complete/`,
    ARCHIVE: (id: string) => `/medical-records/${id}/archive/`,
    ADD_PROCEDURE: (id: string) => `/medical-records/${id}/add_procedure/`,
  },
  
  // Detalles de Registros - Nombre corregido
  RECORD_DETAILS: {
    LIST: '/medical-record-details/',           // Cambio: era /record-details/
    DETAIL: (id: string) => `/medical-record-details/${id}/`,
    CREATE: '/medical-record-details/',
    BY_RECORD: (recordId: string) => `/medical-record-details/?medical_record=${recordId}`,
  },
  
  // Facturas - NO EXISTEN EN BACKEND (comentadas)
  // INVOICES: {
  //   LIST: '/invoices/',
  //   DETAIL: (id: string) => `/invoices/${id}/`,
  //   CREATE: '/invoices/',
  //   BY_RECORD: (recordId: string) => `/invoices/?medical_record=${recordId}`,
  // },
  
  // Servicios Médicos
  PROCEDURES: {
    LIST: '/procedures/',
    DETAIL: (id: string) => `/procedures/${id}/`,
    SEARCH: (query: string) => `/procedures/?search=${query}`,
  },
  
  SPECIALTIES: {
    LIST: '/specialties/',
    DETAIL: (id: string) => `/specialties/${id}/`,
  },
  
  // Productos - NO EXISTEN EN BACKEND (comentados)
  // PRODUCTS: {
  //   LIST: '/products/',
  //   DETAIL: (id: string) => `/products/${id}/`,
  //   SEARCH: (query: string) => `/products/?search=${query}`,
  // },
  
  // Categorías - NO EXISTEN EN BACKEND (comentadas)
  // CATEGORIES: {
  //   LIST: '/categories/',
  //   DETAIL: (id: string) => `/categories/${id}/`,
  // },
  
  // Instalaciones - Rutas especiales del backend
  FACILITIES: {
    LIST: '/facilities/list',                    // Backend usa /list
    DETAIL: (id: string) => `/facilities/${id}/`,
    CREATE: '/facilities',                       // Backend no usa /
    UPDATE: (id: string) => `/facilities/${id}/update`,
    DELETE: (id: string) => `/facilities/${id}/delete`,
  },

  // Perfiles de Doctor
  PROFILES: {
    LIST: '/profiles/',
    DETAIL: (id: string) => `/profiles/${id}/`,
    ME: '/profiles/me/',
  },

  // Usuarios (solo para admin)
  ADMIN_USERS: {
    LIST: '/admin/users/',
    DETAIL: (id: string) => `/admin/users/${id}/`,
  },
};

// Headers por defecto
export const getHeaders = (token?: string) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// Helper para construir URLs
export const buildUrl = (endpoint: string, params?: Record<string, string>) => {
  let url = `${API_BASE_URL}${endpoint}`;
  
  if (params) {
    const queryParams = new URLSearchParams(params).toString();
    url += `?${queryParams}`;
  }
  
  return url;
};
