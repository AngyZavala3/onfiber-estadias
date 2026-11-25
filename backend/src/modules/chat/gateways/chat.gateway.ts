import { Inject, forwardRef } from '@nestjs/common';
import {
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatMessagesService } from '../services/chat-messages.service';

const allowedOrigins =
  process.env.CORS_ORIGIN?.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean) || '*';

@WebSocketGateway({ cors: { origin: allowedOrigins } })
export class ChatGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server!: Server;

  constructor(
    @Inject(forwardRef(() => ChatMessagesService))
    private readonly messagesService: ChatMessagesService,
  ) {}

  afterInit() {
    console.log('Gateway de chat listo');
  }

  handleConnection(client: Socket) {
    console.log(`Cliente conectado al chat: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Cliente desconectado del chat: ${client.id}`);
  }

  // Une el socket a la conversación y entrega su historial.
  @SubscribeMessage('join_chat')
  async joinChat(client: Socket, payload: { customerId: string }) {
    const customerId = String(payload.customerId);
    await client.join(customerId);
    const history = await this.messagesService.getChatHistory(customerId);
    client.emit('chat_history', history);
  }

  // Sale de la sala de la conversación actual.
  @SubscribeMessage('leave_chat')
  leaveChat(client: Socket, payload: { customerId: string }) {
    return client.leave(String(payload.customerId));
  }

  // Guarda el mensaje y lo distribuye a los sockets conectados.
  @SubscribeMessage('send_message')
  sendMessage(client: Socket, payload: { customerId: string; text: string }) {
    return this.messagesService.handleWebOutgoingMessage(
      payload.customerId,
      payload.text,
    );
  }

  // Notifica cambios de pago en la sala del cliente.
  notifyPaymentUpdate(customerId: string, data: object) {
    this.server.to(customerId).emit('payment_update', data);
  }
}
