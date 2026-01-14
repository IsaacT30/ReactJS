// src/data/mockProducts.ts
// Datos de ejemplo para productos médicos

import type { Product, PaginatedResponse } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    description: 'Analgésico y antipirético - Caja x 20 tabletas',
    price: '3.50',
    category: 1,
    category_name: 'Medicamentos',
    stock: 150,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'Ibuprofeno 400mg',
    description: 'Antiinflamatorio no esteroideo - Caja x 10 tabletas',
    price: '4.20',
    category: 1,
    category_name: 'Medicamentos',
    stock: 80,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'Alcohol Antiséptico 250ml',
    description: 'Alcohol etílico 70° para desinfección',
    price: '2.50',
    category: 2,
    category_name: 'Antisépticos',
    stock: 45,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'Gasas Estériles 10x10cm',
    description: 'Paquete x 10 unidades',
    price: '5.00',
    category: 3,
    category_name: 'Material Curaciones',
    stock: 200,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 5,
    name: 'Jeringas 5ml Desechables',
    description: 'Caja x 100 unidades',
    price: '12.00',
    category: 4,
    category_name: 'Material Descartable',
    stock: 60,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 6,
    name: 'Guantes de Látex Talla M',
    description: 'Caja x 100 unidades',
    price: '8.50',
    category: 4,
    category_name: 'Material Descartable',
    stock: 5,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 7,
    name: 'Termómetro Digital',
    description: 'Termómetro digital de uso clínico',
    price: '15.00',
    category: 5,
    category_name: 'Instrumental',
    stock: 0,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 8,
    name: 'Amoxicilina 500mg',
    description: 'Antibiótico - Caja x 21 cápsulas',
    price: '6.80',
    category: 1,
    category_name: 'Medicamentos',
    stock: 95,
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
  },
];

export const getMockProducts = async (
  filters?: { is_active?: boolean; search?: string }
): Promise<PaginatedResponse<Product>> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let products = [...MOCK_PRODUCTS];
  
  if (filters?.is_active !== undefined) {
    products = products.filter(p => p.is_active === filters.is_active);
  }
  
  if (filters?.search) {
    const search = filters.search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.description?.toLowerCase().includes(search) ||
      p.category_name?.toLowerCase().includes(search)
    );
  }
  
  return {
    count: products.length,
    next: null,
    previous: null,
    results: products,
  };
};
