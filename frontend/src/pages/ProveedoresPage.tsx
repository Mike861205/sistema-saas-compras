import React from 'react';

const ProveedoresPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Proveedores</h1>
        <button className="btn-primary">Nuevo Proveedor</button>
      </div>
      
      <div className="card">
        <p className="text-center text-gray-600 py-8">
          Gestión de proveedores en desarrollo
        </p>
      </div>
    </div>
  );
};

export default ProveedoresPage;
