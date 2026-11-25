import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../../common/audit/audit.service';
import { CryptoService } from '../../common/crypto/crypto.service';
import { ChatGateway } from '../chat/gateways/chat.gateway';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
    private readonly cryptoService: CryptoService,
    private readonly chatGateway: ChatGateway,
  ) {}

  // Registrar y procesar un pago dinámico en la BD
  async createPayment(
    userId: string,
    data: { contractId: string | number; amount: number; concept: string; paymentMethod: string; cardNumber?: string },
  ) {
    const encryptedCard = data.cardNumber ? this.cryptoService.encrypt(data.cardNumber) : null;
    const numericContractId = Number(data.contractId);

    const result = await this.prisma.$transaction(async (tx) => {
      // 1. Crear el pago asociado al Contrato en PostgreSQL
      const payment = await tx.payment.create({
        data: {
          referenceNumber: `REF-${Date.now()}`,
          contractId: numericContractId,
          amount: data.amount,
          concept: data.concept,
          status: 'APPROVED',
          paymentMethod: data.paymentMethod,
          cardDetailsEncrypted: encryptedCard,
          paidAt: new Date(),
        },
      });

      // 2. Obtener el Contrato y Cliente correspondiente
      const contract = await tx.contract.findUnique({
        where: { id: numericContractId },
        include: { customer: true },
      });

      return { payment, contract };
    });

    // Auditoría de la transacción
    await this.auditService.saveAudit(userId, 'PAYMENT_PROCESSED', 'payments', result.payment.id, {
      amount: data.amount,
      status: 'APPROVED',
    });

    // 3. Notificar cambios en tiempo real vía WebSocket si existe el cliente
    if (result.contract?.customerId) {
      this.chatGateway.notifyPaymentUpdate(String(result.contract.customerId), {
        lastPaymentDate: result.payment.paidAt,
        lastPaymentStatus: result.payment.status,
      });
    }

    return result.payment;
  }

  // Obtener pagos por ID de cliente desde BD
  async findByCustomer(customerId: string | number) {
    return this.prisma.payment.findMany({
      where: {
        contract: {
          customerId: Number(customerId),
        },
      },
      orderBy: { paidAt: 'desc' },
      include: {
        contract: {
          include: { customer: true },
        },
      },
    });
  }

  // Obtener el historial global de todos los pagos desde BD
  async findAll() {
    return this.prisma.payment.findMany({
      orderBy: { paidAt: 'desc' },
      include: {
        contract: {
          include: { customer: true },
        },
      },
    });
  }

  // Obtener un pago específico por ID desde BD
  async findOne(id: string | number) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: Number(id) },
      include: {
        contract: {
          include: { customer: true },
        },
      },
    });

    if (!payment) {
      throw new NotFoundException('Pago no encontrado');
    }

    return payment;
  }
}