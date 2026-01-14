// src/config/app.config.ts
// Configuración general de la aplicación

export const APP_CONFIG = {
  // Cambiar a 'api' cuando quieras conectar al backend real
  dataSource: 'mock' as 'mock' | 'api',
  
  // URL del backend (para cuando se active 'api')
  apiBaseUrl: 'http://localhost:8000/api',
  
  // Configuración de la app
  appName: 'Clínica Torres',
  appVersion: '1.0.0',
  
  // Paginación
  defaultPageSize: 20,
  
  // Timeouts
  requestTimeout: 30000,
};

// Helper para saber si estamos usando datos mock
export const isUsingMockData = () => APP_CONFIG.dataSource === 'mock';

// Helper para saber si estamos usando API real
export const isUsingRealAPI = () => APP_CONFIG.dataSource === 'api';
