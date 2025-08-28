import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, checkTenantAccess } from '../middleware/auth';
import { CreateOrdenRequest } from '../types';

const router = Router();
const prisma = new PrismaClient();

// Middleware para todas las rutas
router.use(authenticateToken);
router.use(checkTenantAccess);

// Obtener todas las órdenes
router.get('/', async (req: Request, res: Response) => {
  try {
    const ordenes = await prisma.orden.findMany({
      where: { tenantId: req.user!.tenantId },
      include: {
        producto: {
          include: {
            proveedor: {
              select: {
                id: true,
                nombre: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(ordenes);
  } catch (error) {
    console.error('Error obteniendo órdenes:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener orden por ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const orden = await prisma.orden.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      },
      include: {
        producto: {
          include: {
            proveedor: true
          }
        }
      }
    });

    if (!orden) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    res.json(orden);
  } catch (error) {
    console.error('Error obteniendo orden:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Crear nueva orden
router.post('/', async (req: Request, res: Response) => {
  try {
    const { productoId, cantidad }: CreateOrdenRequest = req.body;

    if (!productoId || !cantidad || cantidad <= 0) {
      return res.status(400).json({ 
        error: 'Producto y cantidad válida son requeridos' 
      });
    }

    // Verificar que el producto existe y pertenece al tenant
    const producto = await prisma.producto.findFirst({
      where: { 
        id: productoId,
        tenantId: req.user!.tenantId 
      }
    });

    if (!producto) {
      return res.status(400).json({ error: 'Producto no encontrado o no válido' });
    }

    // Calcular total
    const total = producto.precio * cantidad;

    const orden = await prisma.orden.create({
      data: {
        productoId,
        cantidad,
        total,
        tenantId: req.user!.tenantId
      },
      include: {
        producto: {
          include: {
            proveedor: {
              select: {
                id: true,
                nombre: true
              }
            }
          }
        }
      }
    });

    // Crear transacción de venta
    await prisma.transaccion.create({
      data: {
        tipo: 'VENTA',
        monto: total,
        descripcion: `Venta de ${cantidad} ${producto.nombre}`,
        tenantId: req.user!.tenantId
      }
    });

    res.status(201).json(orden);
  } catch (error) {
    console.error('Error creando orden:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Actualizar orden
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { cantidad } = req.body;

    if (!cantidad || cantidad <= 0) {
      return res.status(400).json({ error: 'Cantidad válida es requerida' });
    }

    // Verificar que la orden existe y pertenece al tenant
    const existingOrden = await prisma.orden.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      },
      include: {
        producto: true
      }
    });

    if (!existingOrden) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    // Calcular nuevo total
    const nuevoTotal = existingOrden.producto.precio * cantidad;

    const orden = await prisma.orden.update({
      where: { id },
      data: {
        cantidad,
        total: nuevoTotal
      },
      include: {
        producto: {
          include: {
            proveedor: {
              select: {
                id: true,
                nombre: true
              }
            }
          }
        }
      }
    });

    res.json(orden);
  } catch (error) {
    console.error('Error actualizando orden:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Eliminar orden
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Verificar que la orden existe y pertenece al tenant
    const orden = await prisma.orden.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      }
    });

    if (!orden) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    await prisma.orden.delete({
      where: { id }
    });

    res.json({ message: 'Orden eliminada exitosamente' });
  } catch (error) {
    console.error('Error eliminando orden:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

export default router;
