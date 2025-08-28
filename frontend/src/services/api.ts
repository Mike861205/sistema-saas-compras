import axios from 'axios';
import {
  AuthResponse,
  LoginCredentials,
  RegisterData,
  Producto,
  CreateProductoData,
  UpdateProductoData,
  Proveedor,
  CreateProveedorData,
  UpdateProveedorData,
  Orden,
  CreateOrdenData,
  Transaccion,
  CreateTransaccionData,
  DashboardFinanciero,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// Instancia de axios configurada
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token de autorización
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API de autenticación
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post('/api/auth/login', credentials);
    return response.data;
  },

  register: async (userData: RegisterData): Promise<AuthResponse> => {
    const response = await api.post('/api/auth/register', userData);
    return response.data;
  },

  verifyToken: async (token: string) => {
    const response = await api.get('/api/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/api/auth/profile');
    return response.data;
  },
};

// API de productos
export const productosApi = {
  getAll: async (): Promise<Producto[]> => {
    const response = await api.get('/api/productos');
    return response.data;
  },

  getById: async (id: string): Promise<Producto> => {
    const response = await api.get(`/api/productos/${id}`);
    return response.data;
  },

  create: async (data: CreateProductoData): Promise<Producto> => {
    const response = await api.post('/api/productos', data);
    return response.data;
  },

  update: async (id: string, data: UpdateProductoData): Promise<Producto> => {
    const response = await api.put(`/api/productos/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/productos/${id}`);
  },
};

// API de proveedores
export const proveedoresApi = {
  getAll: async (): Promise<Proveedor[]> => {
    const response = await api.get('/api/proveedores');
    return response.data;
  },

  getById: async (id: string): Promise<Proveedor> => {
    const response = await api.get(`/api/proveedores/${id}`);
    return response.data;
  },

  create: async (data: CreateProveedorData): Promise<Proveedor> => {
    const response = await api.post('/api/proveedores', data);
    return response.data;
  },

  update: async (id: string, data: UpdateProveedorData): Promise<Proveedor> => {
    const response = await api.put(`/api/proveedores/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/proveedores/${id}`);
  },
};

// API de órdenes
export const ordenesApi = {
  getAll: async (): Promise<Orden[]> => {
    const response = await api.get('/api/ordenes');
    return response.data;
  },

  getById: async (id: string): Promise<Orden> => {
    const response = await api.get(`/api/ordenes/${id}`);
    return response.data;
  },

  create: async (data: CreateOrdenData): Promise<Orden> => {
    const response = await api.post('/api/ordenes', data);
    return response.data;
  },

  update: async (id: string, data: { cantidad: number }): Promise<Orden> => {
    const response = await api.put(`/api/ordenes/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/ordenes/${id}`);
  },
};

// API de finanzas
export const finanzasApi = {
  getDashboard: async (): Promise<DashboardFinanciero> => {
    const response = await api.get('/api/finanzas/dashboard');
    return response.data;
  },

  getTransacciones: async (params?: {
    tipo?: string;
    desde?: string;
    hasta?: string;
  }): Promise<Transaccion[]> => {
    const response = await api.get('/api/finanzas/transacciones', { params });
    return response.data;
  },

  getTransaccionById: async (id: string): Promise<Transaccion> => {
    const response = await api.get(`/api/finanzas/transacciones/${id}`);
    return response.data;
  },

  createTransaccion: async (data: CreateTransaccionData): Promise<Transaccion> => {
    const response = await api.post('/api/finanzas/transacciones', data);
    return response.data;
  },

  updateTransaccion: async (
    id: string, 
    data: Partial<CreateTransaccionData>
  ): Promise<Transaccion> => {
    const response = await api.put(`/api/finanzas/transacciones/${id}`, data);
    return response.data;
  },

  deleteTransaccion: async (id: string): Promise<void> => {
    await api.delete(`/api/finanzas/transacciones/${id}`);
  },
};

export default api;
