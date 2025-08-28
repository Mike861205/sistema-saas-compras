import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, checkTenantAccess } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Middleware para todas las rutas
router.use(authenticateToken);
router.use(checkTenantAccess);

// Obtener todos los productos
router.get('/', async (req: Request, res: Response) => {
  try {
    const productos = await prisma.producto.findMany({
      where: { tenantId: req.user!.tenantId },
      include: {
        proveedor: {
          select: {
            id: true,
            nombre: true,
            contacto: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(productos);
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener producto por ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const producto = await prisma.producto.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      },
      include: {
        proveedor: true
      }
    });

    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(producto);
  } catch (error) {
    console.error('Error obteniendo producto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Crear nuevo producto
router.post('/', async (req: Request, res: Response) => {
  try {
    const { nombre, costo, precio, proveedorId, stock, categoria } = req.body;

    if (!nombre || costo === undefined || precio === undefined) {
      return res.status(400).json({ 
        error: 'Nombre, costo y precio son requeridos' 
      });
    }

    // Verificar que el proveedor existe y pertenece al tenant (si se proporciona)
    if (proveedorId) {
      const proveedor = await prisma.proveedor.findFirst({
        where: { 
          id: proveedorId,
          tenantId: req.user!.tenantId 
        }
      });

      if (!proveedor) {
        return res.status(400).json({ error: 'Proveedor no encontrado o no válido' });
      }
    }

    // Calcular utilidad y margen
    const utilidad = precio - costo;
    const margen = precio > 0 ? ((precio - costo) / precio) * 100 : 0;

    const producto = await prisma.producto.create({
      data: {
        nombre,
        costo: parseFloat(costo),
        precio: parseFloat(precio),
        utilidad,
        margen,
        stock: stock ? parseInt(stock) : 0,
        categoria: categoria || null,
        proveedorId: proveedorId || null,
        tenantId: req.user!.tenantId
      },
      include: {
        proveedor: {
          select: {
            id: true,
            nombre: true,
            contacto: true
          }
        }
      }
    });

    res.status(201).json(producto);
  } catch (error) {
    console.error('Error creando producto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Actualizar producto
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nombre, costo, precio, proveedorId, stock, categoria } = req.body;

    // Verificar que el producto existe y pertenece al tenant
    const existingProducto = await prisma.producto.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      }
    });

    if (!existingProducto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    // Si se proporciona proveedorId, verificar que existe
    if (proveedorId) {
      const proveedor = await prisma.proveedor.findFirst({
        where: { 
          id: proveedorId,
          tenantId: req.user!.tenantId 
        }
      });

      if (!proveedor) {
        return res.status(400).json({ error: 'Proveedor no encontrado o no válido' });
      }
    }

    // Preparar datos de actualización
    const updateData: any = {};
    if (nombre !== undefined) updateData.nombre = nombre;
    if (costo !== undefined) updateData.costo = parseFloat(costo);
    if (precio !== undefined) updateData.precio = parseFloat(precio);
    if (proveedorId !== undefined) updateData.proveedorId = proveedorId;
    if (stock !== undefined) updateData.stock = parseInt(stock);
    if (categoria !== undefined) updateData.categoria = categoria;

    // Recalcular utilidad y margen si se actualizan costo o precio
    if (costo !== undefined || precio !== undefined) {
      const newCosto = costo ?? existingProducto.costo;
      const newPrecio = precio ?? existingProducto.precio;
      updateData.utilidad = newPrecio - newCosto;
      updateData.margen = newPrecio > 0 ? ((newPrecio - newCosto) / newPrecio) * 100 : 0;
    }

    const producto = await prisma.producto.update({
      where: { id },
      data: updateData,
      include: {
        proveedor: {
          select: {
            id: true,
            nombre: true,
            contacto: true
          }
        }
      }
    });

    res.json(producto);
  } catch (error) {
    console.error('Error actualizando producto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Eliminar producto
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Verificar que el producto existe y pertenece al tenant
    const producto = await prisma.producto.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      }
    });

    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    await prisma.producto.delete({
      where: { id }
    });

    res.json({ message: 'Producto eliminado exitosamente' });
  } catch (error) {
    console.error('Error eliminando producto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

export default router;
