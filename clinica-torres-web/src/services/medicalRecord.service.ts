// src/services/medicalRecord.service.ts
// Servicio para gestión de historias clínicas

import { buildUrl, API_ENDPOINTS } from '../config/api';
import { isUsingMockData } from '../config/app.config';
import { 
  getMockMedicalRecords, 
  getMockMedicalRecordById,
  createMockMedicalRecord,
} from '../data/mockMedicalRecords';
import { ApiService } from './api.service';
import type {
  MedicalRecord,
  CreateMedicalRecord,
  PaginatedResponse,
  MedicalRecordFilters,
} from '../types';

export class MedicalRecordService {
  static async getAll(filters?: MedicalRecordFilters): Promise<PaginatedResponse<MedicalRecord>> {
    // Si estamos usando datos mock
    if (isUsingMockData()) {
      return getMockMedicalRecords(filters);
    }
    
    // Si no, usar API real
    const params: Record<string, string> = {};
    
    if (filters) {
      if (filters.status) params.status = filters.status;
      if (filters.patient) params.patient = filters.patient.toString();
      if (filters.doctor) params.doctor = filters.doctor.toString();
      if (filters.facility) params.facility = filters.facility.toString();
      if (filters.search) params.search = filters.search;
      if (filters.admission_date_from) params.admission_date_from = filters.admission_date_from;
      if (filters.admission_date_to) params.admission_date_to = filters.admission_date_to;
    }

    const url = buildUrl(API_ENDPOINTS.MEDICAL_RECORDS.LIST, params);
    return ApiService.get<PaginatedResponse<MedicalRecord>>(url);
  }

  static async getById(id: number): Promise<MedicalRecord> {
    if (isUsingMockData()) {
      return getMockMedicalRecordById(id);
    }
    
    const url = buildUrl(API_ENDPOINTS.MEDICAL_RECORDS.DETAIL(id.toString()));
    return ApiService.get<MedicalRecord>(url);
  }

  static async create(data: CreateMedicalRecord): Promise<MedicalRecord> {
    if (isUsingMockData()) {
      return createMockMedicalRecord(data);
    }
    
    const url = buildUrl(API_ENDPOINTS.MEDICAL_RECORDS.CREATE);
    return ApiService.post<MedicalRecord>(url, data);
  }

  static async create(data: CreateMedicalRecord): Promise<MedicalRecord> {
    if (isUsingMockData()) {
      return createMockMedicalRecord(data);
    }
    
    const url = buildUrl(API_ENDPOINTS.MEDICAL_RECORDS.CREATE);
    return ApiService.post<MedicalRecord>(url, data);
  }

  static async update(id: number, data: Partial<CreateMedicalRecord>): Promise<MedicalRecord> {
    if (isUsingMockData()) {
      // Simular delay y retornar datos actualizados
      await new Promise(resolve => setTimeout(resolve, 500));
      const record = await getMockMedicalRecordById(id);
      return { ...record, ...data };
    }
    
    const url = buildUrl(API_ENDPOINTS.MEDICAL_RECORDS.UPDATE(id.toString()));
    return ApiService.patch<MedicalRecord>(url, data);
  }

  static async delete(id: number): Promise<void> {
    if (isUsingMockData()) {
      await new Promise(resolve => setTimeout(resolve, 400));
      return;
    }
    
    const url = buildUrl(API_ENDPOINTS.MEDICAL_RECORDS.DELETE(id.toString()));
    return ApiService.delete<void>(url);
  }

  static async close(id: number): Promise<MedicalRecord> {
    if (isUsingMockData()) {
      const record = await getMockMedicalRecordById(id);
      return { ...record, status: 'CLOSED' };
    }
    
    const url = buildUrl(API_ENDPOINTS.MEDICAL_RECORDS.UPDATE(id.toString()));
    return ApiService.patch<MedicalRecord>(url, { status: 'CLOSED' });
  }
}
