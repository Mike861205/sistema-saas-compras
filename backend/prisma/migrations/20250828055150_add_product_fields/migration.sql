-- DropForeignKey
ALTER TABLE "productos" DROP CONSTRAINT "productos_proveedorId_fkey";

-- AlterTable
ALTER TABLE "productos" ADD COLUMN     "categoria" TEXT,
ADD COLUMN     "margen" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "stock" INTEGER NOT NULL DEFAULT 0,
ALTER COLUMN "proveedorId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "productos" ADD CONSTRAINT "productos_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "proveedores"("id") ON DELETE SET NULL ON UPDATE CASCADE;
