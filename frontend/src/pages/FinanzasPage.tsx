import React from 'react';

const FinanzasPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Finanzas</h1>
        <button className="btn-primary">Nueva Transacción</button>
      </div>
      
      <div className="card">
        <p className="text-center text-gray-600 py-8">
          Gestión financiera en desarrollo
        </p>
      </div>
    </div>
  );
};

export default FinanzasPage;
