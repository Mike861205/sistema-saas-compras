#!/bin/bash

# Script para configurar el proyecto completo

echo "🚀 Configurando proyecto NeonSaaS..."

# Instalar dependencias del backend
echo "📦 Instalando dependencias del backend..."
cd backend
npm install
cd ..

# Instalar dependencias del frontend
echo "📦 Instalando dependencias del frontend..."
cd frontend
npm install
cd ..

# Copiar archivos de configuración
echo "⚙️ Configurando archivos de entorno..."
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Generar cliente Prisma
echo "🗄️ Generando cliente Prisma..."
cd backend
npx prisma generate

echo "✅ Configuración completada!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Edita backend/.env con tu DATABASE_URL de Neon"
echo "2. Ejecuta 'cd backend && npx prisma migrate dev --name init'"
echo "3. Ejecuta 'cd backend && npx prisma db seed'"
echo "4. Ejecuta 'docker-compose up --build' para iniciar el proyecto"
echo ""
echo "🌐 URLs de acceso:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:4000"
echo "   Usuario demo: demo@test.com / demo2025"
