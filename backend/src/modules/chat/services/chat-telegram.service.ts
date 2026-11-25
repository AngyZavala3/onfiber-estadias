import { Injectable } from '@nestjs/common';
import { Telegraf } from 'telegraf';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class ChatTelegramService {
  constructor(private prisma: PrismaService) {}

  // Envía el texto al chat de Telegram vinculado.
  async sendMessage(chatId: string, text: string) {
    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    if (!token) {
      throw new Error('Falta configurar TELEGRAM_BOT_TOKEN en backend/.env');
    }

    const bot = new Telegraf(token);
    return bot.telegram.sendMessage(chatId, text);
  }

  // Vincular Telegram a cliente por teléfono
  async linkTelegramToCustomer(telegramChatId: string, phone: string) {
    const cleanInputPhone = phone.replace(/\D/g, '');
    const chatId = String(telegramChatId);

    // Buscar clientes en la base de datos
    const customers = await this.prisma.customer.findMany({
      include: { contract: true },
    });

    let customer = customers.find((c) => {
      const dbPhone = c.phone ? c.phone.replace(/\D/g, '') : '';
      return dbPhone.includes(cleanInputPhone) || cleanInputPhone.includes(dbPhone);
    });

    // Crear cliente si no existe
    if (!customer) {
      customer = await this.prisma.customer.create({
        data: {
          phone: phone.trim(),
          fullName: 'Nuevo Contacto (Telegram)',
        },
        include: { contract: true },
      });
    }

    // Limpiar si el ID de Telegram estaba en otro cliente
    await this.prisma.customer.updateMany({
      where: { telegramChatId: chatId },
      data: { telegramChatId: null },
    });

    // Guardar el nuevo Telegram Chat ID
    return await this.prisma.customer.update({
      where: { id: customer.id },
      data: { telegramChatId: chatId },
      include: { contract: true },
    });
  }

  // Guardar mensaje que llega desde Telegram
  async saveIncomingTelegramMessage(telegramChatId: string, encryptedText: string) {
    const chatId = String(telegramChatId);

    let customer = await this.prisma.customer.findFirst({
      where: { telegramChatId: chatId },
      include: { contract: true },
    });

    // Si es un usuario nuevo en Telegram, lo creamos
    if (!customer) {
      customer = await this.prisma.customer.create({
        data: {
          fullName: `Usuario Telegram (${chatId})`,
          phone: `TG-${chatId}`,
          telegramChatId: chatId,
        },
        include: { contract: true },
      });
    }

    // Crear registro del mensaje
    const message = await this.prisma.chatMessage.create({
      data: {
        customerId: customer.id,
        senderType: 'CUSTOMER',
        textEncrypted: encryptedText,
        isFromTelegram: true,
      },
      include: { customer: true },
    });

    return { message, customer };
  }
}