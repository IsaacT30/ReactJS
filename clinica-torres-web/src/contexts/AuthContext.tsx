// src/contexts/AuthContext.tsx
// Contexto para manejar autenticación y sesión de usuario (ReactJS Web)

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthService } from '../services/auth.service';
import { ApiService } from '../services/api.service';
import type { User, LoginCredentials, RegisterData, UserProfile, RolePermissions } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
  
  // Helpers de roles
  isAdmin: () => boolean;
  isDoctor: () => boolean;
  isPatient: () => boolean;
  isNurse: () => boolean;
  isReceptionist: () => boolean;
  
  // Helpers de permisos
  canManageUsers: () => boolean;
  canManageFacilities: () => boolean;
  canManageCatalogs: () => boolean;
  canCreateMedicalRecords: () => boolean;
  canEditMedicalRecords: () => boolean;
  canViewAllRecords: () => boolean;
  canViewOwnRecords: () => boolean;
  
  // Obtener permisos completos
  getPermissions: () => RolePermissions;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEYS = {
  TOKEN: 'clinica_torres_token',
  USER: 'clinica_torres_user',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar sesión guardada al iniciar
  useEffect(() => {
    loadStoredSession();
  }, []);

  const loadStoredSession = () => {
    try {
      const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER);

      if (storedToken && storedUser) {
        ApiService.setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error al cargar sesión:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await AuthService.login(credentials);
      
      // Convertir usuario del backend al formato interno si existe
      const userToSave = response.user ? {
        id: response.user.id,
        email: response.user.email,
        first_name: response.user.username,
        last_name: '',
        role: 'DOCTOR' as const,
        is_active: true,
        created_at: new Date().toISOString(),
      } : null;
      
      // Guardar token y usuario en localStorage
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.access);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userToSave));
      
      ApiService.setToken(response.access);
      setUser(userToSave);
    } catch (error) {
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await AuthService.register(data);
      
      const userToSave = response.user ? {
        id: response.user.id,
        email: response.user.email,
        first_name: response.user.username,
        last_name: '',
        role: 'PATIENT' as const,
        is_active: true,
        created_at: new Date().toISOString(),
      } : null;
      
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.access);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userToSave));
      
      ApiService.setToken(response.access);
      setUser(userToSave);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await AuthService.logout().catch(() => {});
    } finally {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      
      ApiService.setToken(null);
      setUser(null);
    }
  };

  const refreshProfile = async () => {
    try {
      const profile = await AuthService.getProfile();
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(profile));
      setUser(profile);
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      throw error;
    }
  };

  const updateUserProfile = async (data: Partial<UserProfile>) => {
    try {
      const updatedProfile = await AuthService.updateProfile(data);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedProfile));
      setUser(updatedProfile);
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      throw error;
    }
  };

  // ============ HELPERS DE ROLES ============
  
  const isAdmin = () => user?.role === 'ADMIN';
  const isDoctor = () => user?.role === 'DOCTOR';
  const isPatient = () => user?.role === 'PATIENT';
  const isNurse = () => user?.role === 'NURSE';
  const isReceptionist = () => user?.role === 'RECEPTIONIST';

  // ============ HELPERS DE PERMISOS ============
  
  const canManageUsers = () => user?.role === 'ADMIN';
  
  const canManageFacilities = () => user?.role === 'ADMIN';
  
  const canManageCatalogs = () => user?.role === 'ADMIN';
  
  const canCreateMedicalRecords = () => 
    user?.role === 'ADMIN' || user?.role === 'DOCTOR';
  
  const canEditMedicalRecords = () => 
    user?.role === 'ADMIN' || user?.role === 'DOCTOR';
  
  const canViewAllRecords = () => 
    user?.role === 'ADMIN' || user?.role === 'DOCTOR';
  
  const canViewOwnRecords = () => !!user;
  
  const getPermissions = (): RolePermissions => ({
    canManageUsers: canManageUsers(),
    canManageFacilities: canManageFacilities(),
    canManageCatalogs: canManageCatalogs(),
    canCreateMedicalRecords: canCreateMedicalRecords(),
    canEditMedicalRecords: canEditMedicalRecords(),
    canViewAllRecords: canViewAllRecords(),
    canViewOwnRecords: canViewOwnRecords(),
    canManageProcedures: canManageCatalogs(),
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        refreshProfile,
        updateUserProfile,
        // Roles
        isAdmin,
        isDoctor,
        isPatient,
        isNurse,
        isReceptionist,
        // Permisos
        canManageUsers,
        canManageFacilities,
        canManageCatalogs,
        canCreateMedicalRecords,
        canEditMedicalRecords,
        canViewAllRecords,
        canViewOwnRecords,
        getPermissions,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
}
