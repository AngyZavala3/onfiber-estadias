import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CryptoService } from '../../../common/crypto/crypto.service';
import { ChatGateway } from '../gateways/chat.gateway';
import { ChatTelegramService } from './chat-telegram.service';

@Injectable()
export class ChatMessagesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cryptoService: CryptoService,
    @Inject(forwardRef(() => ChatGateway))
    private readonly chatGateway: ChatGateway,
    private readonly telegramService: ChatTelegramService,
  ) {}

  // 1. Procesa y envía mensajes iniciados desde el panel Web
  async handleWebOutgoingMessage(customerId: string | number, text: string) {
    const numericCustomerId = Number(customerId);
    const encryptedText = this.cryptoService.encrypt(text);

    const customer = await this.prisma.customer.findUnique({
      where: { id: numericCustomerId },
    });

    if (!customer) {
      throw new NotFoundException(`Cliente con ID ${customerId} no encontrado`);
    }

    const message = await this.prisma.chatMessage.create({
      data: {
        customerId: numericCustomerId,
        senderType: 'SUPPORT',
        textEncrypted: encryptedText,
        isFromTelegram: false,
      },
    });

    if (customer.telegramChatId) {
      try {
        await this.telegramService.sendMessage(customer.telegramChatId, text);
      } catch (error) {
        console.error(`Error al enviar mensaje a Telegram para el cliente ${customerId}:`, error);
      }
    }

    const decryptedMessage = {
      ...message,
      customer,
      text: text,
    };

    this.chatGateway.server.emit('newMessage', decryptedMessage);
    this.chatGateway.server.to(String(numericCustomerId)).emit('receive_message', decryptedMessage);

    return decryptedMessage;
  }

  // 2. Obtiene el historial de mensajes desencriptados de un cliente
  async getChatHistory(customerId: string | number) {
    const parsedId = Number(customerId);

    if (!parsedId || isNaN(parsedId)) {
      return [];
    }

    const messages = await this.prisma.chatMessage.findMany({
      where: { customerId: parsedId },
      orderBy: { createdAt: 'asc' },
    });

    return messages.map((msg) => ({
      ...msg,
      text: this.cryptoService.decrypt(msg.textEncrypted),
    }));
  }
}