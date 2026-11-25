import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

// 1. Configurar la conexión y el adaptador de PostgreSQL
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 2. Instanciar PrismaClient con el adaptador
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Limpiando base de datos por completo...');

  // Eliminar registros respetando las restricciones de clave foránea
  await prisma.auditLog.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.workTicket.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.contract.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.user.deleteMany();

  console.log('Base de datos limpiada con éxito. Lista para producción.');
}

main()
  .catch((e) => {
    console.error('Error al limpiar la base de datos:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });