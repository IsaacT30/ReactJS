// src/data/mockMedicalRecords.ts
// Datos de ejemplo para historias clínicas

import type { MedicalRecord, PaginatedResponse } from '../types';

export const MOCK_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 1,
    patient: 1,
    patient_name: 'Juan Pérez García',
    admission_date: '2025-12-15T08:00:00Z',
    discharge_date: undefined,
    diagnosis: 'Hipertensión arterial',
    symptoms: 'Dolor de cabeza frecuente, mareos, visión borrosa ocasional',
    treatment: 'Losartán 50mg cada 12 horas, dieta baja en sodio, ejercicio regular',
    notes: 'Paciente con antecedentes familiares de hipertensión. Seguimiento cada 2 semanas.',
    status: 'OPEN',
    doctor: 2,
    doctor_name: 'Dra. María González',
    facility: 1,
    facility_name: 'Consultorio 101',
    created_at: '2025-12-15T08:00:00Z',
    updated_at: '2025-12-15T08:00:00Z',
  },
  {
    id: 2,
    patient: 2,
    patient_name: 'Laura Rodríguez Sánchez',
    admission_date: '2025-12-16T10:30:00Z',
    discharge_date: undefined,
    diagnosis: 'Gripe común (Influenza A)',
    symptoms: 'Fiebre de 38.5°C, tos seca, dolor muscular, fatiga',
    treatment: 'Paracetamol 500mg cada 8h, reposo, hidratación abundante',
    notes: 'Evolución favorable. Reposo de 5 días.',
    status: 'OPEN',
    doctor: 2,
    doctor_name: 'Dra. María González',
    facility: 2,
    facility_name: 'Consultorio 102',
    created_at: '2025-12-16T10:30:00Z',
    updated_at: '2025-12-16T10:30:00Z',
  },
  {
    id: 3,
    patient: 3,
    patient_name: 'Pedro Martínez López',
    admission_date: '2025-12-10T14:00:00Z',
    discharge_date: '2025-12-14T16:00:00Z',
    diagnosis: 'Gastroenteritis aguda',
    symptoms: 'Náuseas, vómitos, diarrea, dolor abdominal',
    treatment: 'Suero oral, dieta blanda, antiespasmódicos',
    notes: 'Paciente dado de alta. Evolución satisfactoria.',
    status: 'CLOSED',
    doctor: 2,
    doctor_name: 'Dra. María González',
    facility: 3,
    facility_name: 'Emergencias',
    created_at: '2025-12-10T14:00:00Z',
    updated_at: '2025-12-14T16:00:00Z',
  },
  {
    id: 4,
    patient: 4,
    patient_name: 'Carmen Flores Ruiz',
    admission_date: '2025-12-17T09:15:00Z',
    discharge_date: undefined,
    diagnosis: 'Diabetes Mellitus tipo 2 - Control',
    symptoms: 'Polidipsia, poliuria, pérdida de peso leve',
    treatment: 'Metformina 850mg c/12h, dieta controlada, ejercicio',
    notes: 'Control de glucemia mensual. Educación diabetológica iniciada.',
    status: 'OPEN',
    doctor: 2,
    doctor_name: 'Dra. María González',
    facility: 1,
    facility_name: 'Consultorio 101',
    created_at: '2025-12-17T09:15:00Z',
    updated_at: '2025-12-17T09:15:00Z',
  },
  {
    id: 5,
    patient: 5,
    patient_name: 'Roberto Vega Castro',
    admission_date: '2025-12-18T11:00:00Z',
    discharge_date: undefined,
    diagnosis: 'Faringitis bacteriana',
    symptoms: 'Dolor de garganta intenso, fiebre 38°C, dificultad al tragar',
    treatment: 'Amoxicilina 500mg c/8h por 7 días, analgésicos',
    notes: 'Cultivo de garganta tomado. Reevaluación en 3 días.',
    status: 'OPEN',
    doctor: 2,
    doctor_name: 'Dra. María González',
    facility: 2,
    facility_name: 'Consultorio 102',
    created_at: '2025-12-18T11:00:00Z',
    updated_at: '2025-12-18T11:00:00Z',
  },
];

export const getMockMedicalRecords = async (
  filters?: { status?: 'OPEN' | 'CLOSED' }
): Promise<PaginatedResponse<MedicalRecord>> => {
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 600));
  
  let records = [...MOCK_MEDICAL_RECORDS];
  
  if (filters?.status) {
    records = records.filter(r => r.status === filters.status);
  }
  
  return {
    count: records.length,
    next: null,
    previous: null,
    results: records,
  };
};

export const getMockMedicalRecordById = async (id: number): Promise<MedicalRecord> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const record = MOCK_MEDICAL_RECORDS.find(r => r.id === id);
  if (!record) {
    throw new Error('Historia clínica no encontrada');
  }
  
  return record;
};

export const createMockMedicalRecord = async (data: any): Promise<MedicalRecord> => {
  await new Promise(resolve => setTimeout(resolve, 700));
  
  const newRecord: MedicalRecord = {
    id: Math.max(...MOCK_MEDICAL_RECORDS.map(r => r.id)) + 1,
    patient: data.patient,
    patient_name: `Paciente #${data.patient}`,
    admission_date: data.admission_date,
    discharge_date: undefined,
    diagnosis: data.diagnosis,
    symptoms: data.symptoms,
    treatment: data.treatment,
    notes: data.notes || '',
    status: 'OPEN',
    doctor: data.doctor,
    doctor_name: 'Dra. María González',
    facility: data.facility,
    facility_name: 'Consultorio 101',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  
  MOCK_MEDICAL_RECORDS.unshift(newRecord);
  return newRecord;
};
