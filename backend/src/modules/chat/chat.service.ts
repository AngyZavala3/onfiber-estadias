import { Injectable, Inject, forwardRef, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Telegraf } from 'telegraf';
import { CryptoService } from '../../common/crypto/crypto.service';
import { ChatGateway } from './gateways/chat.gateway';
import { ChatTelegramService } from './services/chat-telegram.service';
import { ChatMessagesService } from './services/chat-messages.service';
import { ChatCustomerService } from './services/chat-customer.service';

@Injectable()
export class ChatService implements OnModuleInit, OnModuleDestroy {
  private bot: Telegraf | null = null;

  constructor(
    private readonly cryptoService: CryptoService,
    private readonly telegramSubService: ChatTelegramService,
    private readonly messagesSubService: ChatMessagesService,
    private readonly customerSubService: ChatCustomerService,
    @Inject(forwardRef(() => ChatGateway))
    private readonly chatGateway: ChatGateway,
  ) {}

  async onModuleInit() {
    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    if (!token) {
      console.warn('Telegram no iniciado: falta TELEGRAM_BOT_TOKEN en backend/.env');
      return;
    }

    this.bot = new Telegraf(token);

    this.bot.start(async (ctx: any) => {
      const chatId = String(ctx.chat.id);
      const text = String(ctx.message?.text || '');
      const phone = text.replace(/^\/start(?:@[^ ]+)?\s*/i, '').trim();

      if (phone) {
        try {
          await this.linkTelegramChatToCustomer(chatId, phone);
          await ctx.reply('Telegram vinculado correctamente al cliente. Ya puedes enviar y recibir mensajes.');
          return;
        } catch (error) {
          console.error('Error al vincular Telegram por /start:', error);
        }
      }

      await ctx.reply(
        `Bot conectado. Tu Chat ID es ${chatId}.\n` +
        'Para vincularte a un cliente, escribe: /vincular 5512345678',
      );
    });

    this.bot.command('vincular', async (ctx: any) => {
      const chatId = String(ctx.chat.id);
      const text = String(ctx.message?.text || '');
      const phone = text.replace(/^\/vincular(?:@[^ ]+)?\s*/i, '').trim();

      if (!phone) {
        await ctx.reply('Escribe el número en este formato: /vincular 5512345678');
        return;
      }

      try {
        await this.linkTelegramChatToCustomer(chatId, phone);
        await ctx.reply('Telegram vinculado correctamente al cliente.');
      } catch (error) {
        console.error('Error al vincular Telegram:', error);
        await ctx.reply('No fue posible vincular el chat. Revisa el número e inténtalo nuevamente.');
      }
    });

    this.bot.on('text', async (ctx: any) => {
      const text = String(ctx.message?.text || '').trim();
      if (!text || text.startsWith('/')) return;

      try {
        await this.handleIncomingTelegramMessage(String(ctx.chat.id), text);
      } catch (error) {
        console.error('Error al procesar mensaje entrante de Telegram:', error);
        await ctx.reply('No fue posible guardar el mensaje.');
      }
    });

    this.bot.catch((error: unknown) => {
      console.error('Error del bot de Telegram:', error);
    });

    void this.bot.launch({ dropPendingUpdates: true }).then(() => {
      console.log('Bot de Telegram iniciado');
    }).catch((error: unknown) => {
      console.error('No se pudo iniciar el bot de Telegram:', error);
    });
  }

  async onModuleDestroy() {
    this.bot?.stop('Aplicación detenida');
  }

  // 1. Vincular Telegram
  async linkTelegramChatToCustomer(telegramChatId: string, phone: string) {
    const customer = await this.telegramSubService.linkTelegramToCustomer(telegramChatId, phone);

    const formattedConversation = {
      id: String(customer.id),
      contractNumber: customer.contract?.contractNumber || 'PROSPECTO',
      fullName: customer.fullName,
      address: customer.contract?.address || 'Sin dirección',
      phone: customer.phone || 'Sin teléfono',
      internetPlan: customer.contract?.internetPlan || 'Sin plan activo',
      telegramChatId: customer.telegramChatId,
      lastTelegramMessage: {
        text: 'Chat conectado',
        createdAt: new Date().toISOString(),
      },
    };

    this.chatGateway.server.emit('telegram_linked', formattedConversation);
    return customer;
  }

  // 2. Recibir mensaje de Telegram
  async handleIncomingTelegramMessage(telegramChatId: string, text: string) {
    const encryptedText = this.cryptoService.encrypt(text);
    const { message, customer } = await this.telegramSubService.saveIncomingTelegramMessage(
      telegramChatId,
      encryptedText,
    );

    const decryptedMessage = {
      ...message,
      text: text,
    };

    this.chatGateway.server.to(String(customer.id)).emit('receive_message', decryptedMessage);
    this.chatGateway.server.emit('newMessage', decryptedMessage);

    return decryptedMessage;
  }

  // 3. Enviar mensaje desde la plataforma web
  async handleWebOutgoingMessage(customerId: string | number, text: string) {
    return this.messagesSubService.handleWebOutgoingMessage(customerId, text);
  }

  // 4. Obtener historial de mensajes
  async getChatHistory(customerId: string | number) {
    return this.messagesSubService.getChatHistory(customerId);
  }

  // 5. Actualizar cliente desde chat
  async updateCustomer(customerId: string | number, data: any) {
    return this.customerSubService.updateCustomer(customerId, data);
  }

  // 6. Obtener lista de conversaciones
  async getTelegramConversations() {
    return this.customerSubService.getTelegramConversations();
  }

  // 7. Crear cliente rápido por teléfono
  async createCustomerByPhone(phone: string) {
    return this.customerSubService.createCustomerByPhone(phone);
  }
}