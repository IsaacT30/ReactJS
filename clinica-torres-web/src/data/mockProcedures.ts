// src/data/mockProcedures.ts
// Datos de ejemplo para procedimientos médicos

import type { Procedure, PaginatedResponse } from '../types';

export const MOCK_PROCEDURES: Procedure[] = [
  {
    id: 1,
    name: 'Consulta Médica General',
    description: 'Consulta de medicina general con examen físico completo',
    price: '25.00',
    specialty: 1,
    specialty_name: 'Medicina General',
    duration_minutes: 30,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'Electrocardiograma',
    description: 'Estudio de la actividad eléctrica del corazón',
    price: '35.00',
    specialty: 2,
    specialty_name: 'Cardiología',
    duration_minutes: 20,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'Análisis de Sangre Completo',
    description: 'Hemograma completo con diferencial',
    price: '45.00',
    specialty: 3,
    specialty_name: 'Laboratorio',
    duration_minutes: 15,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'Radiografía de Tórax',
    description: 'Estudio radiológico del tórax (PA y lateral)',
    price: '40.00',
    specialty: 4,
    specialty_name: 'Radiología',
    duration_minutes: 15,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 5,
    name: 'Ecografía Abdominal',
    description: 'Ecografía de cavidad abdominal completa',
    price: '60.00',
    specialty: 4,
    specialty_name: 'Radiología',
    duration_minutes: 30,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 6,
    name: 'Curación de Heridas',
    description: 'Limpieza y curación de heridas superficiales',
    price: '15.00',
    specialty: 5,
    specialty_name: 'Enfermería',
    duration_minutes: 20,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 7,
    name: 'Control de Presión Arterial',
    description: 'Toma y monitoreo de presión arterial',
    price: '10.00',
    specialty: 5,
    specialty_name: 'Enfermería',
    duration_minutes: 10,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 8,
    name: 'Test de Glucosa',
    description: 'Medición de glucosa en sangre',
    price: '8.00',
    specialty: 3,
    specialty_name: 'Laboratorio',
    duration_minutes: 10,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
];

export const getMockProcedures = async (
  filters?: { is_active?: boolean; search?: string }
): Promise<PaginatedResponse<Procedure>> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let procedures = [...MOCK_PROCEDURES];
  
  if (filters?.is_active !== undefined) {
    procedures = procedures.filter(p => p.is_active === filters.is_active);
  }
  
  if (filters?.search) {
    const search = filters.search.toLowerCase();
    procedures = procedures.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.description?.toLowerCase().includes(search) ||
      p.specialty_name?.toLowerCase().includes(search)
    );
  }
  
  return {
    count: procedures.length,
    next: null,
    previous: null,
    results: procedures,
  };
};

export const searchMockProcedures = async (query: string): Promise<PaginatedResponse<Procedure>> => {
  return getMockProcedures({ search: query });
};
