import { Module } from '@nestjs/common';
import { MercadoPagoController } from './mercadopago.controller';
import { MercadoPagoService } from './mercadopago.service';
import { MercadoPagoApiService } from './services/mercadopago-api.service';
import { PrismaModule } from '../../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MercadoPagoController],
  providers: [MercadoPagoService, MercadoPagoApiService],
})
export class MercadoPagoModule {}