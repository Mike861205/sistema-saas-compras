export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN';
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Producto {
  id: string;
  nombre: string;
  costo: number;
  precio: number;
  utilidad: number;
  proveedorId: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  proveedor?: Proveedor;
}

export interface Proveedor {
  id: string;
  nombre: string;
  contacto?: string;
  email?: string;
  telefono?: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  productos?: Producto[];
}

export interface Orden {
  id: string;
  productoId: string;
  cantidad: number;
  total: number;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  producto?: Producto;
}

export interface Transaccion {
  id: string;
  tipo: 'INGRESO' | 'EGRESO' | 'COMPRA' | 'VENTA';
  monto: number;
  descripcion?: string;
  fecha: Date;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthPayload {
  userId: string;
  email: string;
  role: string;
  tenantId: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  tenantId?: string;
}

export interface CreateProductoRequest {
  nombre: string;
  costo: number;
  precio: number;
  proveedorId: string;
}

export interface UpdateProductoRequest {
  nombre?: string;
  costo?: number;
  precio?: number;
  proveedorId?: string;
}

export interface CreateProveedorRequest {
  nombre: string;
  contacto?: string;
  email?: string;
  telefono?: string;
}

export interface UpdateProveedorRequest {
  nombre?: string;
  contacto?: string;
  email?: string;
  telefono?: string;
}

export interface CreateOrdenRequest {
  productoId: string;
  cantidad: number;
}

export interface CreateTransaccionRequest {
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
