import { Module } from '@nestjs/common';
import { ChatController } from './controller/chat.controller';
import { ChatService } from './chat.service';
import { ChatGateway } from './gateways/chat.gateway';
import { ChatTelegramService } from './services/chat-telegram.service';
import { ChatMessagesService } from './services/chat-messages.service';
import { ChatCustomerService } from './services/chat-customer.service';

@Module({
  controllers: [ChatController],
  providers: [
    ChatService,
    ChatGateway,
    ChatTelegramService,
    ChatMessagesService,
    ChatCustomerService,
  ],
  exports: [ChatService, ChatGateway],
})
export class ChatModule {}