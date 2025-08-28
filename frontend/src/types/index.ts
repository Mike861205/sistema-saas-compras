export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN';
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  tenantId?: string;
}

export interface Producto {
  id: string;
  nombre: string;
  costo: number;
  precio: number;
  utilidad: number;
  proveedorId: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
  proveedor?: Proveedor;
}

export interface CreateProductoData {
  nombre: string;
  costo: number;
  precio: number;
  proveedorId: string;
}

export interface UpdateProductoData {
  nombre?: string;
  costo?: number;
  precio?: number;
  proveedorId?: string;
}

export interface Proveedor {
  id: string;
  nombre: string;
  contacto?: string;
  email?: string;
  telefono?: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
  productos?: Producto[];
}

export interface CreateProveedorData {
  nombre: string;
  contacto?: string;
  email?: string;
  telefono?: string;
}

export interface UpdateProveedorData {
  nombre?: string;
  contacto?: string;
  email?: string;
  telefono?: string;
}

export interface Orden {
  id: string;
  productoId: string;
  cantidad: number;
  total: number;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
  producto?: Producto;
}

export interface CreateOrdenData {
  productoId: string;
  cantidad: number;
}

export interface Transaccion {
  id: string;
  tipo: 'INGRESO' | 'EGRESO' | 'COMPRA' | 'VENTA';
  monto: number;
  descripcion?: string;
  fecha: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTransaccionData {
  tipo: 'INGRESO' | 'EGRESO' | 'COMPRA' | 'VENTA';
  monto: number;
  descripcion?: string;
}

export interface DashboardFinanciero {
  totalIngresos: number;
  totalEgresos: number;
  utilidadNeta: number;
  transaccionesRecientes: Transaccion[];
  ventasPorMes: { mes: string; ventas: number }[];
  productosTopVentas: { producto: string; cantidad: number }[];
}

export interface ApiError {
  error: string;
  details?: any;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
