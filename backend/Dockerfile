# Usar imagen base de Node.js 18
FROM node:18-alpine

# Instalar OpenSSL requerido para Prisma
RUN apk add --no-cache openssl

# Establecer directorio de trabajo
WORKDIR /app

# Copiar archivos de configuración
COPY package*.json ./
COPY tsconfig.json ./

# Instalar dependencias
RUN npm install

# Copiar código fuente
COPY . .

# Generar cliente de Prisma
RUN npx prisma generate

# Compilar TypeScript
RUN npm run build

# Verificar que el archivo app.js se generó
RUN ls -la dist/

# Exponer puerto
EXPOSE 4000

# Comando por defecto
CMD ["npm", "start"]
