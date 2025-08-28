import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, checkTenantAccess } from '../middleware/auth';
import { CreateTransaccionRequest, DashboardFinanciero } from '../types';

const router = Router();
const prisma = new PrismaClient();

// Middleware para todas las rutas
router.use(authenticateToken);
router.use(checkTenantAccess);

// Dashboard financiero
router.get('/dashboard', async (req: Request, res: Response) => {
  try {
    const tenantId = req.user!.tenantId;

    // Obtener todas las transacciones
    const transacciones = await prisma.transaccion.findMany({
      where: { tenantId },
      orderBy: { fecha: 'desc' }
    });

    // Calcular totales
    const totalIngresos = transacciones
      .filter(t => ['INGRESO', 'VENTA'].includes(t.tipo))
      .reduce((sum, t) => sum + Math.abs(t.monto), 0);

    const totalEgresos = transacciones
      .filter(t => ['EGRESO', 'COMPRA'].includes(t.tipo))
      .reduce((sum, t) => sum + Math.abs(t.monto), 0);

    const utilidadNeta = totalIngresos - totalEgresos;

    // Transacciones recientes (últimas 10)
    const transaccionesRecientes = transacciones.slice(0, 10).map(t => ({
      ...t,
      descripcion: t.descripcion || undefined
    }));

    // Ventas por mes (últimos 6 meses)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const ventasPorMes = await prisma.transaccion.groupBy({
      by: ['fecha'],
      where: {
        tenantId,
        tipo: 'VENTA',
        fecha: {
          gte: sixMonthsAgo
        }
      },
      _sum: {
        monto: true
      }
    });

    // Formatear ventas por mes
    const ventasFormateadas = ventasPorMes.map(venta => ({
      mes: venta.fecha.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }),
      ventas: venta._sum.monto || 0
    }));

    // Productos top ventas
    const ordenes = await prisma.orden.findMany({
      where: { tenantId },
      include: {
        producto: {
          select: {
            nombre: true
          }
        }
      }
    });

    const productosVentas = ordenes.reduce((acc: any, orden) => {
      const nombre = orden.producto.nombre;
      if (!acc[nombre]) {
        acc[nombre] = 0;
      }
      acc[nombre] += orden.cantidad;
      return acc;
    }, {});

    const productosTopVentas = Object.entries(productosVentas)
      .map(([producto, cantidad]) => ({ producto, cantidad: cantidad as number }))
      .sort((a, b) => b.cantidad - a.cantidad)
      .slice(0, 5);

    const dashboard: DashboardFinanciero = {
      totalIngresos,
      totalEgresos,
      utilidadNeta,
      transaccionesRecientes,
      ventasPorMes: ventasFormateadas,
      productosTopVentas
    };

    res.json(dashboard);
  } catch (error) {
    console.error('Error obteniendo dashboard:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener todas las transacciones
router.get('/transacciones', async (req: Request, res: Response) => {
  try {
    const { tipo, desde, hasta } = req.query;
    
    const whereClause: any = {
      tenantId: req.user!.tenantId
    };

    if (tipo) {
      whereClause.tipo = tipo;
    }

    if (desde || hasta) {
      whereClause.fecha = {};
      if (desde) whereClause.fecha.gte = new Date(desde as string);
      if (hasta) whereClause.fecha.lte = new Date(hasta as string);
    }

    const transacciones = await prisma.transaccion.findMany({
      where: whereClause,
      orderBy: { fecha: 'desc' }
    });

    res.json(transacciones);
  } catch (error) {
    console.error('Error obteniendo transacciones:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener transacción por ID
router.get('/transacciones/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const transaccion = await prisma.transaccion.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      }
    });

    if (!transaccion) {
      return res.status(404).json({ error: 'Transacción no encontrada' });
    }

    res.json(transaccion);
  } catch (error) {
    console.error('Error obteniendo transacción:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Crear nueva transacción
router.post('/transacciones', async (req: Request, res: Response) => {
  try {
    const { tipo, monto, descripcion }: CreateTransaccionRequest = req.body;

    if (!tipo || !monto) {
      return res.status(400).json({ 
        error: 'Tipo y monto son requeridos' 
      });
    }

    if (!['INGRESO', 'EGRESO', 'COMPRA', 'VENTA'].includes(tipo)) {
      return res.status(400).json({ 
        error: 'Tipo de transacción inválido' 
      });
    }

    const transaccion = await prisma.transaccion.create({
      data: {
        tipo,
        monto,
        descripcion,
        tenantId: req.user!.tenantId
      }
    });

    res.status(201).json(transaccion);
  } catch (error) {
    console.error('Error creando transacción:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Actualizar transacción
router.put('/transacciones/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { tipo, monto, descripcion } = req.body;

    // Verificar que la transacción existe y pertenece al tenant
    const existingTransaccion = await prisma.transaccion.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      }
    });

    if (!existingTransaccion) {
      return res.status(404).json({ error: 'Transacción no encontrada' });
    }

    // Preparar datos de actualización
    const updateData: any = {};
    if (tipo !== undefined) {
      if (!['INGRESO', 'EGRESO', 'COMPRA', 'VENTA'].includes(tipo)) {
        return res.status(400).json({ error: 'Tipo de transacción inválido' });
      }
      updateData.tipo = tipo;
    }
    if (monto !== undefined) updateData.monto = monto;
    if (descripcion !== undefined) updateData.descripcion = descripcion;

    const transaccion = await prisma.transaccion.update({
      where: { id },
      data: updateData
    });

    res.json(transaccion);
  } catch (error) {
    console.error('Error actualizando transacción:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Eliminar transacción
router.delete('/transacciones/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Verificar que la transacción existe y pertenece al tenant
    const transaccion = await prisma.transaccion.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      }
    });

    if (!transaccion) {
      return res.status(404).json({ error: 'Transacción no encontrada' });
    }

    await prisma.transaccion.delete({
      where: { id }
    });

    res.json({ message: 'Transacción eliminada exitosamente' });
  } catch (error) {
    console.error('Error eliminando transacción:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

export default router;
