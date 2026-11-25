import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { PaymentStatus } from '@prisma/client';
import { MercadoPagoApiService } from './services/mercadopago-api.service';

@Injectable()
export class MercadoPagoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mercadoPagoApi: MercadoPagoApiService,
  ) {}

  // PASO 1: Generar el enlace de cobro
  async createPaymentLink(customerId: number, amount: number, concept: string, ngrokUrl: string) {
    return this.mercadoPagoApi.createPaymentLink(customerId, amount, concept, ngrokUrl);
  }

  // PASO 2: Consultar la información de un pago recibido
  async getPayment(paymentId: string) {
    return this.mercadoPagoApi.getPayment(paymentId);
  }

  // PASO 3: Guardar el pago aprobado en la base de datos
  async savePaymentToDatabase(data: {
    referenceNumber: string;
    contractId: number;
    amount: number;
    concept: string;
    paymentMethod: string;
  }) {
    return this.prisma.payment.create({
      data: {
        referenceNumber: data.referenceNumber,
        contractId: data.contractId,
        amount: data.amount,
        concept: data.concept,
        status: PaymentStatus.APPROVED,
        paymentMethod: data.paymentMethod,
        paidAt: new Date(),
      },
    });
  }

  // PASO 4: Consultar todo el historial de pagos
  async getAllPaymentsWithCustomer() {
    return this.prisma.payment.findMany({
      include: {
        contract: {
          include: {
            customer: {
              select: {
                id: true,
                fullName: true,
                phone: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // PASO 5: Consultar los pagos de un solo cliente
  async getPaymentsByCustomerId(customerId: number) {
    return this.prisma.payment.findMany({
      where: {
        contract: {
          customerId: Number(customerId),
        },
      },
      include: {
        contract: {
          include: {
            customer: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}