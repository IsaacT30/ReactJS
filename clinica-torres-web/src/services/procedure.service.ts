// src/services/procedure.service.ts
// Servicio para procedimientos médicos

import { buildUrl, API_ENDPOINTS } from '../config/api';
import { isUsingMockData } from '../config/app.config';
import { getMockProcedures, searchMockProcedures } from '../data/mockProcedures';
import { ApiService } from './api.service';
import type { Procedure, PaginatedResponse, ProcedureFilters } from '../types';

export class ProcedureService {
  static async getAll(filters?: ProcedureFilters): Promise<PaginatedResponse<Procedure>> {
    if (isUsingMockData()) {
      return getMockProcedures(filters);
    }
    
    const params: Record<string, string> = {};
    
    if (filters) {
      if (filters.specialty) params.specialty = filters.specialty.toString();
      if (filters.is_active !== undefined) params.is_active = filters.is_active.toString();
      if (filters.search) params.search = filters.search;
      if (filters.min_price) params.min_price = filters.min_price.toString();
      if (filters.max_price) params.max_price = filters.max_price.toString();
    }

    const url = buildUrl(API_ENDPOINTS.PROCEDURES.LIST, params);
    return ApiService.get<PaginatedResponse<Procedure>>(url);
  }

  static async getById(id: number): Promise<Procedure> {
    if (isUsingMockData()) {
      // Simular búsqueda por ID en datos mock
      const all = await getMockProcedures();
      const procedure = all.results.find(p => p.id === id);
      if (!procedure) throw new Error('Procedimiento no encontrado');
      return procedure;
    }
    
    const url = buildUrl(API_ENDPOINTS.PROCEDURES.DETAIL(id.toString()));
    return ApiService.get<Procedure>(url);
  }

  static async search(query: string): Promise<PaginatedResponse<Procedure>> {
    if (isUsingMockData()) {
      return searchMockProcedures(query);
    }
    
    const url = buildUrl(API_ENDPOINTS.PROCEDURES.SEARCH(query));
    return ApiService.get<PaginatedResponse<Procedure>>(url);
  }
}
