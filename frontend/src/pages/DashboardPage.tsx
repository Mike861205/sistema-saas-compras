import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package, Users } from 'lucide-react';
import { finanzasApi } from '../services/api';
import { DashboardFinanciero } from '../types';
import { toast } from 'react-hot-toast';

const DashboardPage: React.FC = () => {
  const [dashboard, setDashboard] = useState<DashboardFinanciero | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await finanzasApi.getDashboard();
      setDashboard(data);
    } catch (error: any) {
      toast.error('Error al cargar el dashboard');
      console.error('Error loading dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No se pudieron cargar los datos del dashboard</p>
      </div>
    );
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Resumen general de tu negocio</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Ingresos Totales</p>
              <p className="text-3xl font-bold">${dashboard.totalIngresos.toLocaleString()}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-red-500 to-red-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100">Egresos Totales</p>
              <p className="text-3xl font-bold">${dashboard.totalEgresos.toLocaleString()}</p>
            </div>
            <TrendingDown className="w-12 h-12 text-red-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Utilidad Neta</p>
              <p className="text-3xl font-bold">${dashboard.utilidadNeta.toLocaleString()}</p>
            </div>
            <DollarSign className="w-12 h-12 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Ventas por Mes */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ventas por Mes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboard.ventasPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value}`, 'Ventas']} />
              <Bar dataKey="ventas" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Productos */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Productos Más Vendidos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dashboard.productosTopVentas}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ producto, percent }) => `${producto} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="cantidad"
              >
                {dashboard.productosTopVentas.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transacciones Recientes */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Transacciones Recientes</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="table-header">Tipo</th>
                <th className="table-header">Descripción</th>
                <th className="table-header">Monto</th>
                <th className="table-header">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {dashboard.transaccionesRecientes.map((transaccion) => (
                <tr key={transaccion.id}>
                  <td className="table-cell">
                    <span className={`badge ${
                      transaccion.tipo === 'VENTA' || transaccion.tipo === 'INGRESO' 
                        ? 'badge-success' 
                        : 'badge-error'
                    }`}>
                      {transaccion.tipo}
                    </span>
                  </td>
                  <td className="table-cell">{transaccion.descripcion || 'Sin descripción'}</td>
                  <td className="table-cell">
                    <span className={
                      transaccion.tipo === 'VENTA' || transaccion.tipo === 'INGRESO'
                        ? 'text-green-600 font-semibold'
                        : 'text-red-600 font-semibold'
                    }>
                      {transaccion.tipo === 'VENTA' || transaccion.tipo === 'INGRESO' ? '+' : '-'}
                      ${Math.abs(transaccion.monto).toLocaleString()}
                    </span>
                  </td>
                  <td className="table-cell">
                    {new Date(transaccion.fecha).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card text-center hover:shadow-lg transition-shadow cursor-pointer">
          <Package className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900">Productos</h4>
          <p className="text-sm text-gray-600">Gestionar inventario</p>
        </div>
        
        <div className="card text-center hover:shadow-lg transition-shadow cursor-pointer">
          <Users className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900">Proveedores</h4>
          <p className="text-sm text-gray-600">Administrar contactos</p>
        </div>
        
        <div className="card text-center hover:shadow-lg transition-shadow cursor-pointer">
          <ShoppingCart className="w-8 h-8 text-success-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900">Órdenes</h4>
          <p className="text-sm text-gray-600">Nueva compra</p>
        </div>
        
        <div className="card text-center hover:shadow-lg transition-shadow cursor-pointer">
          <DollarSign className="w-8 h-8 text-warning-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900">Finanzas</h4>
          <p className="text-sm text-gray-600">Ver reportes</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
