// src/types/index.ts
// Tipos para la aplicación de Clínica Torres

// ===== TIPOS DE ESTADO =====
export type ApiState<T> =
  | { status: "IDLE"; data: null; error: null }
  | { status: "LOADING"; data: null; error: null }
  | { status: "SUCCESS"; data: T; error: null }
  | { status: "ERROR"; data: null; error: string };

export type LoadState<T> =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; data: T }
  | { type: "error"; message: string; code?: number };

// ===== USUARIOS Y AUTENTICACIÓN =====
// Tipos de roles disponibles en el sistema
export type UserRole = 'ADMIN' | 'DOCTOR' | 'NURSE' | 'RECEPTIONIST' | 'PATIENT';

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

// Permisos por rol
export interface RolePermissions {
  canManageUsers: boolean;
  canManageFacilities: boolean;
  canManageCatalogs: boolean;
  canCreateMedicalRecords: boolean;
  canEditMedicalRecords: boolean;
  canViewAllRecords: boolean;
  canViewOwnRecords: boolean;
  canManageProcedures: boolean;
}

export interface UserProfile extends User {
  phone?: string;
  address?: string;
  specialty?: number;
  // Campos adicionales del backend Django
  user?: number;
  full_name?: string;
  license_number?: string;
  specialization?: string;
  bio?: string;
  updated_at?: string;
}

export interface AuthResponse {
  access: string;      // Token de acceso JWT
  refresh: string;     // Token de refresh JWT
  user?: {             // Usuario opcional del backend
    id: number;
    username: string;
    email: string;
  };
}

export interface LoginCredentials {
  username: string;    // Backend Django usa 'username', NO 'email'
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  role?: string;
}

// ===== PACIENTES =====
export interface Patient {
  id: number;
  first_name: string;
  last_name: string;
  identification: string;
  birth_date: string;
  gender: 'M' | 'F' | 'O';
  phone?: string;
  email?: string;
  address?: string;
  emergency_contact?: string;
  emergency_phone?: string;
  created_at: string;
  updated_at: string;
}

// ===== HISTORIAS CLÍNICAS =====
export interface MedicalRecord {
  id: number;
  record_number: string;
  patient_name: string;
  patient_id_number: string;
  patient_birth_date: string;
  patient_phone: string;
  patient_email: string;
  patient_address: string;
  diagnosis: string;
  symptoms: string;
  observations: string;
  status: 'DRAFT' | 'IN_PROGRESS' | 'COMPLETED' | 'ARCHIVED';
  total_cost: string;
  created_at: string;
  updated_at: string;
  details?: MedicalRecordDetail[];
  doctor: number;
}

export interface MedicalRecordDetail {
  id: number;
  medical_record: number;
  procedure_id: number;
  procedure_name: string;
  procedure_code: string;
  notes: string;
  procedure_date: string;
  cost: string;
}

export interface CreateMedicalRecord {
  patient_name: string;
  patient_id_number: string;
  patient_birth_date: string;
  patient_phone?: string;
  patient_email?: string;
  patient_address?: string;
  diagnosis?: string;
  symptoms?: string;
  observations?: string;
}

// ===== DETALLES DE REGISTRO =====
export interface RecordDetail {
  id: number;
  medical_record: number;
  detail_type: 'PROCEDURE' | 'PRODUCT';
  procedure?: number;
  procedure_name?: string;
  product?: number;
  product_name?: string;
  quantity: number;
  unit_price: string;
  subtotal: string;
  created_at: string;
}

export interface CreateRecordDetail {
  medical_record: number;
  detail_type: 'PROCEDURE' | 'PRODUCT';
  procedure?: number;
  product?: number;
  quantity: number;
  unit_price: string;
}

// ===== FACTURAS =====
export interface Invoice {
  id: number;
  medical_record: number;
  patient_name?: string;
  issue_date: string;
  due_date: string;
  subtotal: string;
  tax: string;
  total: string;
  status: 'PENDING' | 'PAID' | 'CANCELLED';
  payment_method?: 'CASH' | 'CARD' | 'TRANSFER' | 'INSURANCE';
  notes?: string;
  created_at: string;
  updated_at: string;
}

// ===== SERVICIOS MÉDICOS =====
export interface Specialty {
  id: number;
  name: string;
  slug: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Procedure {
  id: number;
  name: string;
  slug: string;
  code: string;
  description: string;
  cost: string;
  duration_minutes: number;
  is_active: boolean;
  specialty_id: number;
  specialty_name: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: string;
  category: number;
  category_name?: string;
  stock: number;
  is_active: boolean;
  created_at: string;
}

// ===== INSTALACIONES =====
export interface MedicalFacility {
  id: number;
  code: string;
  name: string;
  facility_type: 'CLINIC' | 'HOSPITAL' | 'LABORATORY' | 'EMERGENCY';
  address: string;
  city: string;
  phone: string;
  email: string;
  capacity: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Mantener alias para compatibilidad
export type Facility = MedicalFacility;

// ===== RESPUESTAS PAGINADAS =====
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ===== TIPOS DE FILTROS Y BÚSQUEDA =====
export interface MedicalRecordFilters {
  status?: 'OPEN' | 'CLOSED';
  patient?: number;
  doctor?: number;
  facility?: number;
  admission_date_from?: string;
  admission_date_to?: string;
  search?: string;
}

export interface ProcedureFilters {
  specialty?: number;
  is_active?: boolean;
  search?: string;
  min_price?: number;
  max_price?: number;
}

export interface ProductFilters {
  category?: number;
  is_active?: boolean;
  search?: string;
  min_stock?: number;
}

export type ProductDTO = { 
  id: string; 
  name: string; 
  price: number;
  category: string;
};

// Ejemplo de estados
export const idleState: LoadState<ProductDTO[]> = { type: "idle" };
export const loadingState: LoadState<ProductDTO[]> = { type: "loading" };
export const successState: LoadState<ProductDTO[]> = {
  type: "success",
  data: [
    { id: "1", name: "Mouse Gaming", price: 45.99, category: "Electrónica" },
    { id: "2", name: "Teclado Mecánico", price: 89.99, category: "Electrónica" },
    { id: "3", name: "Monitor 24\"", price: 199.99, category: "Electrónica" },
  ]
};
export const errorState: LoadState<ProductDTO[]> = {
  type: "error",
  message: "No se pudieron cargar los productos",
  code: 500
};

// ===== PERMISOS POR ROL =====
export interface RolePermissions {
  canManageUsers: boolean;
  canManageFacilities: boolean;
  canManageCatalogs: boolean;
  canCreateMedicalRecords: boolean;
  canEditMedicalRecords: boolean;
  canViewAllRecords: boolean;
  canViewOwnRecords: boolean;
  canManageProcedures: boolean;
}

// ===== EN TypeScriptDemo.tsx AGREGA ESTE COMPONENTE =====
/*
// Importa los tipos primero
import { LoadState, ProductDTO, successState } from '../types';

// Dentro del componente TypeScriptDemo, agrega:

function StateExample() {
  const [state, setState] = React.useState<LoadState<ProductDTO[]>>(successState);
  
  const renderContent = () => {
    // TypeScript INFIERE el tipo exacto basado en 'type'
    switch (state.type) {
      case "idle":
        return <Text style={styles.value}>Presiona cargar para comenzar</Text>;
        
      case "loading":
        return (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ActivityIndicator size="small" color="#58a6ff" />
            <Text style={[styles.value, { marginLeft: 10 }]}>Cargando productos...</Text>
          </View>
        );
        
      case "success":
        return (
          <View>
            <Text style={styles.value}>✓ {state.data.length} productos cargados</Text>
            {state.data.map(product => (
              <View key={product.id} style={styles.productItem}>
                <Text style={styles.value}>{product.name}</Text>
                <Text style={styles.label}>${product.price.toFixed(2)}</Text>
              </View>
            ))}
          </View>
        );
        
      case "error":
        return (
          <View>
            <Text style={[styles.value, styles.error]}>✗ {state.message}</Text>
            {state.code && (
              <Text style={styles.label}>Código: {state.code}</Text>
            )}
          </View>
        );
        
      default:
        // TypeScript asegura que cubrimos todos los casos
        const _exhaustiveCheck: never = state;
        return null;
    }
  };
  
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>5. Union Types para Estado</Text>
      <View style={styles.card}>
        {renderContent()}
      </View>
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
        <AppButton
          title="Idle"
          onPress={() => setState({ type: "idle" })}
          variant="outline"
          style={{ flex: 1, marginRight: 5 }}
        />
        <AppButton
          title="Loading"
          onPress={() => setState({ type: "loading" })}
          variant="outline"
          style={{ flex: 1, marginHorizontal: 5 }}
        />
        <AppButton
          title="Success"
          onPress={() => setState(successState)}
          variant="outline"
          style={{ flex: 1, marginLeft: 5 }}
        />
      </View>
    </View>
  );
}

// Luego en el return principal:
// <StateExample />

// Agrega estos estilos:
const additionalStyles = {
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
  }
};
*/