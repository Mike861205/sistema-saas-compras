import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, checkTenantAccess } from '../middleware/auth';
import { CreateProveedorRequest, UpdateProveedorRequest } from '../types';

const router = Router();
const prisma = new PrismaClient();

// Middleware para todas las rutas
router.use(authenticateToken);
router.use(checkTenantAccess);

// Obtener todos los proveedores
router.get('/', async (req: Request, res: Response) => {
  try {
    const proveedores = await prisma.proveedor.findMany({
      where: { tenantId: req.user!.tenantId },
      include: {
        productos: {
          select: {
            id: true,
            nombre: true,
            precio: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(proveedores);
  } catch (error) {
    console.error('Error obteniendo proveedores:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener proveedor por ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const proveedor = await prisma.proveedor.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      },
      include: {
        productos: true
      }
    });

    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }

    res.json(proveedor);
  } catch (error) {
    console.error('Error obteniendo proveedor:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Crear nuevo proveedor
router.post('/', async (req: Request, res: Response) => {
  try {
    const { nombre, contacto, email, telefono }: CreateProveedorRequest = req.body;

    if (!nombre) {
      return res.status(400).json({ 
        error: 'El nombre del proveedor es requerido' 
      });
    }

    const proveedor = await prisma.proveedor.create({
      data: {
        nombre,
        contacto,
        email,
        telefono,
        tenantId: req.user!.tenantId
      }
    });

    res.status(201).json(proveedor);
  } catch (error) {
    console.error('Error creando proveedor:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Actualizar proveedor
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nombre, contacto, email, telefono }: UpdateProveedorRequest = req.body;

    // Verificar que el proveedor existe y pertenece al tenant
    const existingProveedor = await prisma.proveedor.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      }
    });

    if (!existingProveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }

    // Preparar datos de actualización
    const updateData: any = {};
    if (nombre !== undefined) updateData.nombre = nombre;
    if (contacto !== undefined) updateData.contacto = contacto;
    if (email !== undefined) updateData.email = email;
    if (telefono !== undefined) updateData.telefono = telefono;

    const proveedor = await prisma.proveedor.update({
      where: { id },
      data: updateData,
      include: {
        productos: {
          select: {
            id: true,
            nombre: true,
            precio: true
          }
        }
      }
    });

    res.json(proveedor);
  } catch (error) {
    console.error('Error actualizando proveedor:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Eliminar proveedor
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Verificar que el proveedor existe y pertenece al tenant
    const proveedor = await prisma.proveedor.findFirst({
      where: { 
        id,
        tenantId: req.user!.tenantId 
      },
      include: {
        productos: true
      }
    });

    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }

    // Verificar si tiene productos asociados
    if (proveedor.productos.length > 0) {
      return res.status(400).json({ 
        error: 'No se puede eliminar el proveedor porque tiene productos asociados' 
      });
    }

    await prisma.proveedor.delete({
      where: { id }
    });

    res.json({ message: 'Proveedor eliminado exitosamente' });
  } catch (error) {
    console.error('Error eliminando proveedor:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

export default router;
