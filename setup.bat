@echo off
echo 🚀 Configurando proyecto NeonSaaS...

REM Instalar dependencias del backend
echo 📦 Instalando dependencias del backend...
cd backend
npm install
cd ..

REM Instalar dependencias del frontend
echo 📦 Instalando dependencias del frontend...
cd frontend
npm install
cd ..

REM Copiar archivos de configuración
echo ⚙️ Configurando archivos de entorno...
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env

REM Generar cliente Prisma
echo 🗄️ Generando cliente Prisma...
cd backend
npx prisma generate
cd ..

echo ✅ Configuración completada!
echo.
echo 📋 Próximos pasos:
echo 1. Edita backend\.env con tu DATABASE_URL de Neon
echo 2. Ejecuta 'cd backend && npx prisma migrate dev --name init'
echo 3. Ejecuta 'cd backend && npx prisma db seed'
echo 4. Ejecuta 'docker-compose up --build' para iniciar el proyecto
echo.
echo 🌐 URLs de acceso:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:4000
echo    Usuario demo: demo@test.com / demo2025

pause
