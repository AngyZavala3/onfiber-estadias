import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CryptoService } from '../../../common/crypto/crypto.service';
import { ChatGateway } from '../gateways/chat.gateway';

@Injectable()
export class ChatCustomerService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cryptoService: CryptoService,
    @Inject(forwardRef(() => ChatGateway))
    private readonly chatGateway: ChatGateway,
  ) {}

  // 1. Vincula el chat de Telegram con un cliente por su número de teléfono
  async linkTelegramChatToCustomer(telegramChatId: string, phone: string) {
    const inputCleanPhone = phone.replace(/\D/g, '');
    const stringChatId = String(telegramChatId);

    const customers = await this.prisma.customer.findMany({
      include: { contract: true },
    });

    let customerToLink = customers.find((c) => {
      const dbCleanPhone = c.phone ? c.phone.replace(/\D/g, '') : '';
      return dbCleanPhone.includes(inputCleanPhone) || inputCleanPhone.includes(dbCleanPhone);
    });

    if (!customerToLink) {
      customerToLink = await this.prisma.customer.create({
        data: {
          phone: phone.trim(),
          fullName: 'Nuevo Contacto (Telegram)',
        },
        include: { contract: true },
      });
    }

    await this.prisma.customer.updateMany({
      where: { telegramChatId: stringChatId },
      data: { telegramChatId: null },
    });

    const updatedCustomer = await this.prisma.customer.update({
      where: { id: customerToLink.id },
      data: { telegramChatId: stringChatId },
      include: { contract: true },
    });

    const formattedConversation = {
      id: String(updatedCustomer.id),
      contractNumber: updatedCustomer.contract?.contractNumber || 'PROSPECTO',
      fullName: updatedCustomer.fullName,
      address: updatedCustomer.contract?.address || 'Sin dirección',
      phone: updatedCustomer.phone || 'Sin teléfono',
      internetPlan: updatedCustomer.contract?.internetPlan || 'Sin plan activo',
      telegramChatId: updatedCustomer.telegramChatId,
      lastTelegramMessage: {
        text: 'Chat conectado',
        createdAt: new Date().toISOString(),
      },
    };

    this.chatGateway.server.emit('telegram_linked', formattedConversation);
    return updatedCustomer;
  }

  // 2. Actualiza los datos del cliente y su contrato asociado
  async updateCustomer(
    customerId: string | number,
    data: {
      fullName?: string;
      phone?: string;
      telegramChatId?: string | null;
      address?: string;
      internetPlan?: string;
    },
  ) {
    const numericId = Number(customerId);

    const existingCustomer = await this.prisma.customer.findUnique({
      where: { id: numericId },
      include: { contract: true },
    });

    if (!existingCustomer) {
      throw new NotFoundException(`Cliente con ID ${customerId} no encontrado`);
    }

    await this.prisma.customer.update({
      where: { id: numericId },
      data: {
        ...(data.fullName !== undefined && { fullName: data.fullName }),
        ...(data.phone !== undefined && { phone: data.phone }),
        ...(data.telegramChatId !== undefined && {
          telegramChatId: data.telegramChatId ? String(data.telegramChatId) : null,
        }),
      },
    });

    if (data.address !== undefined || data.internetPlan !== undefined) {
      if (existingCustomer.contract) {
        await this.prisma.contract.update({
          where: { id: existingCustomer.contract.id },
          data: {
            ...(data.address !== undefined && { address: data.address }),
            ...(data.internetPlan !== undefined && { internetPlan: data.internetPlan }),
          },
        });
      } else if (data.address || data.internetPlan) {
        const count = await this.prisma.contract.count();
        const contractNumber = `CTR-${1001 + count}`;

        await this.prisma.contract.create({
          data: {
            customerId: numericId,
            contractNumber,
            address: data.address || 'Sin dirección',
            internetPlan: data.internetPlan || 'Sin plan activo',
            cutoffDay: 5,
            status: 'ACTIVE',
          },
        });
      }
    }

    const fullUpdatedCustomer = await this.prisma.customer.findUnique({
      where: { id: numericId },
      include: { contract: true },
    });

    if (!fullUpdatedCustomer) {
      throw new NotFoundException(`Error al recuperar datos del cliente ID ${numericId}`);
    }

    const formattedData = {
      id: String(fullUpdatedCustomer.id),
      contractNumber: fullUpdatedCustomer.contract?.contractNumber || 'PROSPECTO',
      fullName: fullUpdatedCustomer.fullName,
      address: fullUpdatedCustomer.contract?.address || 'Sin dirección',
      phone: fullUpdatedCustomer.phone || 'Sin teléfono',
      internetPlan: fullUpdatedCustomer.contract?.internetPlan || 'Sin plan activo',
      telegramChatId: fullUpdatedCustomer.telegramChatId,
    };

    this.chatGateway.server.emit('telegram_linked', formattedData);
    return formattedData;
  }

  // 3. Obtiene el listado completo de conversaciones activas
  async getTelegramConversations() {
    const customers = await this.prisma.customer.findMany({
      orderBy: { updatedAt: 'desc' },
      include: {
        contract: {
          include: {
            payments: {
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
          },
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    return customers.map((customer) => {
      const lastMsg = customer.messages && customer.messages[0];
      const lastPayment = customer.contract?.payments?.[0];

      let messageText = 'Sin vinculación a Telegram';
      if (customer.telegramChatId) {
        messageText = 'Chat conectado';
      }

      if (lastMsg) {
        try {
          messageText = this.cryptoService.decrypt(lastMsg.textEncrypted);
        } catch (e) {
          messageText = 'Mensaje recibido';
        }
      }

      const status = lastPayment?.status ? String(lastPayment.status) : 'SIN PAGO';
      const rawDate = lastPayment?.paidAt || lastPayment?.createdAt || null;
      const date = rawDate ? new Date(rawDate).toISOString() : null;

      return {
        id: String(customer.id),
        contractNumber: customer.contract?.contractNumber || 'PROSPECTO',
        fullName: customer.fullName,
        address: customer.contract?.address || 'Sin dirección',
        phone: customer.phone || 'Sin teléfono',
        internetPlan: customer.contract?.internetPlan || 'Sin plan activo',
        telegramChatId: customer.telegramChatId,
        lastPaymentStatus: status,
        lastPaymentDate: date,
        lastTelegramMessage: {
          text: messageText,
          createdAt: lastMsg ? lastMsg.createdAt : customer.updatedAt,
        },
      };
    });
  }

  // 4. Crea un cliente rápido únicamente con su número telefónico
  async createCustomerByPhone(phone: string) {
    const newCustomer = await this.prisma.customer.create({
      data: {
        phone: phone.trim(),
        fullName: 'Nuevo Contacto',
      },
      include: { contract: true },
    });

    const formattedCustomer = {
      id: String(newCustomer.id),
      contractNumber: 'PROSPECTO',
      fullName: newCustomer.fullName,
      address: 'Sin dirección',
      phone: newCustomer.phone,
      internetPlan: 'Sin plan activo',
      telegramChatId: null,
      lastTelegramMessage: {
        text: 'Chat conectado',
        createdAt: new Date().toISOString(),
      },
    };

    this.chatGateway.server.emit('telegram_linked', formattedCustomer);
    return newCustomer;
  }
}