// src/data/mockUsers.ts
// Datos de ejemplo para usuarios

import type { User, UserProfile, AuthResponse } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 1,
    email: 'admin@clinicatorres.com',
    first_name: 'Carlos',
    last_name: 'Torres',
    role: 'ADMIN',
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 2,
    email: 'doctor@clinicatorres.com',
    first_name: 'María',
    last_name: 'González',
    role: 'DOCTOR',
    is_active: true,
    created_at: '2025-01-15T00:00:00Z',
  },
  {
    id: 3,
    email: 'enfermera@clinicatorres.com',
    first_name: 'Ana',
    last_name: 'Martínez',
    role: 'NURSE',
    is_active: true,
    created_at: '2025-02-01T00:00:00Z',
  },
  {
    id: 4,
    email: 'paciente@clinicatorres.com',
    first_name: 'Juan',
    last_name: 'Pérez',
    role: 'PATIENT',
    is_active: true,
    created_at: '2025-03-01T00:00:00Z',
  },
];

export const MOCK_USER_PROFILE: UserProfile = {
  id: 1,
  email: 'admin@clinicatorres.com',
  first_name: 'Carlos',
  last_name: 'Torres',
  role: 'ADMIN',
  is_active: true,
  created_at: '2025-01-01T00:00:00Z',
  phone: '0999123456',
  address: 'Av. Principal 123, Quito',
};

export const MOCK_AUTH_RESPONSE: AuthResponse = {
  access: 'mock-jwt-token-access-123456789',
  refresh: 'mock-jwt-token-refresh-987654321',
  user: MOCK_USERS[0],
};

// Simular login
export const mockLogin = async (username: string, password: string): Promise<AuthResponse> => {
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Validar credenciales (cualquier username/password válido funciona en mock)
  if (username && password) {
    // Buscar por email o username
    const user = MOCK_USERS.find(u => 
      u.email === username || 
      u.first_name.toLowerCase() === username.toLowerCase() ||
      u.email.split('@')[0] === username
    ) || MOCK_USERS[0];
    
    return {
      access: 'mock-jwt-token-access-' + Date.now(),
      refresh: 'mock-jwt-token-refresh-' + Date.now(),
      user: {
        id: user.id,
        username: user.email.split('@')[0],
        email: user.email,
      },
    };
  }
  
  throw new Error('Credenciales inválidas');
};
