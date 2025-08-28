# Sistema SaaS de Compras Multi-tenant

Un sistema moderno de gestión de compras con arquitectura multi-tenant, desarrollado con React, Node.js, TypeScript, Prisma y PostgreSQL en Neon.

## 🚀 Características

- **Multi-tenant**: Datos aislados por esquema de base de datos
- **Frontend React**: Interfaz moderna con Tailwind CSS
- **Backend Node.js**: API REST con TypeScript y Express
- **Base de datos**: PostgreSQL 17 en Neon con Prisma ORM
- **Autenticación**: JWT con roles de usuario
- **Docker**: Contenedores para desarrollo y producción

## 📁 Estructura del Proyecto

```
C:\proyectoneon\
├── backend/                 # API Node.js + TypeScript
│   ├── src/
│   │   ├── controllers/     # Controladores de rutas
│   │   ├── middleware/      # Middleware personalizado
│   │   ├── routes/          # Definición de rutas
│   │   ├── services/        # Lógica de negocio
│   │   ├── types/           # Tipos TypeScript
│   │   ├── utils/           # Utilidades
│   │   └── app.ts           # Configuración de Express
│   ├── prisma/
│   │   ├── schema.prisma    # Esquema de base de datos
│   │   └── migrations/      # Migraciones
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── frontend/                # React + TypeScript
│   ├── src/
│   │   ├── components/      # Componentes reutilizables
│   │   ├── pages/           # Páginas principales
│   │   ├── services/        # Servicios API
│   │   ├── types/           # Tipos TypeScript
│   │   ├── utils/           # Utilidades
│   │   └── App.tsx
│   ├── public/
│   ├── package.json
│   ├── tailwind.config.js
│   └── Dockerfile
├── docker-compose.yml       # Orquestación de contenedores
└── README.md               # Este archivo
```

## 🛠️ Tecnologías

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Base de datos**: PostgreSQL 17 (Neon)
- **Autenticación**: JWT, bcrypt
- **Contenedores**: Docker, Docker Compose

## 📊 Base de Datos

### Esquemas:
- **auth**: Gestión de usuarios y autenticación
- **compras**: Productos, proveedores y órdenes
- **finanzas**: Transacciones y reportes financieros

### Conexión a Neon:
```
postgresql://neondb_owner:npg_2iVsSywnIRX5@ep-fragrant-lab-afzen5ir-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- Docker Desktop
- Git

### 1. Clonar e instalar dependencias

```bash
# Clonar el repositorio
git clone <repository-url>
cd proyectoneon

# Instalar dependencias del backend
cd backend
npm install

# Instalar dependencias del frontend
cd ../frontend
npm install
```

### 2. Configurar variables de entorno

Crear archivo `.env` en la carpeta `backend/`:

```env
DATABASE_URL="postgresql://neondb_owner:npg_2iVsSywnIRX5@ep-fragrant-lab-afzen5ir-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
JWT_SECRET="tu_jwt_secret_super_seguro"
PORT=4000
NODE_ENV=development
```

### 3. Configurar base de datos

```bash
cd backend

# Generar cliente Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev --name init

# Cargar datos de prueba
npx prisma db seed
```

### 4. Ejecutar en desarrollo

#### Opción A: Con Docker (Recomendado)

```bash
# Desde la raíz del proyecto
docker-compose up --build
```

#### Opción B: Manual

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

## 🌐 Acceso al Sistema

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Usuario demo**: 
  - Email: demo@test.com
  - Contraseña: demo2025

## 📋 Funcionalidades

### Página Pública
- Información del sistema
- Características principales
- Formulario de contacto
- Enlaces a redes sociales

### Panel de Control
- **Productos**: Alta, edición y gestión
- **Proveedores**: Registro y administración
- **Costos y Precios**: Control de utilidades
- **Finanzas**: Estado financiero con gráficos
- **Órdenes**: Gestión de compras

## 🏗️ API Endpoints

### Autenticación
- `POST /auth/login` - Iniciar sesión
- `POST /auth/register` - Registrar usuario
- `GET /auth/profile` - Perfil del usuario

### Productos
- `GET /productos` - Listar productos
- `POST /productos` - Crear producto
- `PUT /productos/:id` - Actualizar producto
- `DELETE /productos/:id` - Eliminar producto

### Proveedores
- `GET /proveedores` - Listar proveedores
- `POST /proveedores` - Crear proveedor
- `PUT /proveedores/:id` - Actualizar proveedor
- `DELETE /proveedores/:id` - Eliminar proveedor

### Órdenes
- `GET /ordenes` - Listar órdenes
- `POST /ordenes` - Crear orden
- `PUT /ordenes/:id` - Actualizar orden
- `DELETE /ordenes/:id` - Eliminar orden

### Finanzas
- `GET /finanzas/dashboard` - Dashboard financiero
- `GET /finanzas/transacciones` - Listar transacciones
- `POST /finanzas/transacciones` - Crear transacción

## 🔒 Multi-tenancy

El sistema utiliza aislamiento de datos por esquema de base de datos. Cada tenant tiene sus propios esquemas:
- `tenant1_compras`, `tenant1_finanzas`
- `tenant2_compras`, `tenant2_finanzas`
- etc.

## 🐳 Docker

### Desarrollo
```bash
docker-compose up --build
```

### Producción
```bash
docker-compose -f docker-compose.prod.yml up --build
```

## 📝 Notas de Desarrollo

- El puerto del frontend es 3000
- El puerto del backend es 4000
- La base de datos está alojada en Neon (PostgreSQL 17)
- Se incluyen datos demo para pruebas
- Autenticación JWT con roles de usuario

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para detalles.
