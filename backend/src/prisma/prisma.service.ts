import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    // 1. Obtener la cadena de conexión desde .env
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error(
        'ERROR CRÍTICO: La variable DATABASE_URL no está definida en el archivo .env',
      );
    }

    // 2. Crear el pool asegurando que parse la URL correctamente
    const pool = new Pool({
      connectionString,
    });

    // 3. Crear el adaptador de Prisma para PostgreSQL
    const adapter = new PrismaPg(pool);

    // 4. Pasar el adaptador a la clase padre PrismaClient
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}