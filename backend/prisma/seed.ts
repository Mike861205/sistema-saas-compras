import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Crear usuario demo
  const hashedPassword = await bcrypt.hash('demo2025', 10);
  
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@test.com' },
    update: {},
    create: {
      email: 'demo@test.com',
      name: 'Usuario Demo',
      password: hashedPassword,
      role: 'ADMIN',
      tenantId: 'tenant1',
    },
  });

  console.log('✅ Usuario demo creado:', demoUser.email);

  // Crear proveedores demo
  const proveedor1 = await prisma.proveedor.create({
    data: {
      nombre: 'TechSupply Corp',
      contacto: 'Juan Pérez',
      email: 'contacto@techsupply.com',
      telefono: '+1-555-0123',
      tenantId: 'tenant1',
    },
  });

  const proveedor2 = await prisma.proveedor.create({
    data: {
      nombre: 'ElectroMart SA',
      contacto: 'María González',
      email: 'ventas@electromart.com',
      telefono: '+1-555-0456',
      tenantId: 'tenant1',
    },
  });

  console.log('✅ Proveedores demo creados');

  // Crear productos demo
  const productos = [
    {
      nombre: 'Laptop Dell Inspiron 15',
      costo: 450.00,
      precio: 699.99,
      utilidad: 249.99,
      proveedorId: proveedor1.id,
      tenantId: 'tenant1',
    },
    {
      nombre: 'Mouse Logitech MX Master 3',
      costo: 65.00,
      precio: 99.99,
      utilidad: 34.99,
      proveedorId: proveedor1.id,
      tenantId: 'tenant1',
    },
    {
      nombre: 'Teclado Mecánico RGB',
      costo: 85.00,
      precio: 139.99,
      utilidad: 54.99,
      proveedorId: proveedor2.id,
      tenantId: 'tenant1',
    },
    {
      nombre: 'Monitor 24" Full HD',
      costo: 120.00,
      precio: 199.99,
      utilidad: 79.99,
      proveedorId: proveedor2.id,
      tenantId: 'tenant1',
    },
    {
      nombre: 'Auriculares Bluetooth',
      costo: 35.00,
      precio: 59.99,
      utilidad: 24.99,
      proveedorId: proveedor1.id,
      tenantId: 'tenant1',
    },
  ];

  for (const producto of productos) {
    await prisma.producto.create({ data: producto });
  }

  console.log('✅ Productos demo creados');

  // Crear órdenes demo
  const productosCreados = await prisma.producto.findMany({
    where: { tenantId: 'tenant1' }
  });

  const ordenes = [
    {
      productoId: productosCreados[0].id,
      cantidad: 2,
      total: productosCreados[0].precio * 2,
      tenantId: 'tenant1',
    },
    {
      productoId: productosCreados[1].id,
      cantidad: 5,
      total: productosCreados[1].precio * 5,
      tenantId: 'tenant1',
    },
    {
      productoId: productosCreados[2].id,
      cantidad: 1,
      total: productosCreados[2].precio * 1,
      tenantId: 'tenant1',
    },
  ];

  for (const orden of ordenes) {
    await prisma.orden.create({ data: orden });
  }

  console.log('✅ Órdenes demo creadas');

  // Crear transacciones demo
  const transacciones = [
    {
      tipo: 'VENTA' as const,
      monto: 1399.98,
      descripcion: 'Venta de 2 laptops Dell',
      tenantId: 'tenant1',
    },
    {
      tipo: 'COMPRA' as const,
      monto: -900.00,
      descripcion: 'Compra de inventory laptops',
      tenantId: 'tenant1',
    },
    {
      tipo: 'VENTA' as const,
      monto: 499.95,
      descripcion: 'Venta de 5 mouse Logitech',
      tenantId: 'tenant1',
    },
    {
      tipo: 'INGRESO' as const,
      monto: 2500.00,
      descripcion: 'Pago de cliente corporativo',
      tenantId: 'tenant1',
    },
    {
      tipo: 'EGRESO' as const,
      monto: -350.00,
      descripcion: 'Gastos operativos del mes',
      tenantId: 'tenant1',
    },
  ];

  for (const transaccion of transacciones) {
    await prisma.transaccion.create({ data: transaccion });
  }

  console.log('✅ Transacciones demo creadas');

  console.log('🎉 Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
