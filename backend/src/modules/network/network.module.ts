// backend/src/modules/network/network.module.ts
import { Module } from '@nestjs/common';
import { NetworkController } from './network.controller';
import { NetworkService } from './network.service';
import { PrismaModule } from '../../prisma/prisma.module'; // O PrismaService si no usas PrismaModule separado

@Module({
  imports: [PrismaModule], // Asegura la conexión a la base de datos para validar los estados de contrato
  controllers: [NetworkController],
  providers: [NetworkService],
  exports: [NetworkService],
})
export class NetworkModule {}