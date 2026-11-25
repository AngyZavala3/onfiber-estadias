import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ChatCustomerService } from '../services/chat-customer.service';

@Controller('chat')
export class ChatController {
	constructor(private readonly chatCustomerService: ChatCustomerService) {}

	// Devuelve las conversaciones que muestra el panel de chat.
	@Get('telegram-conversations')
	getTelegramConversations() {
		return this.chatCustomerService.getTelegramConversations();
	}

	// Crea un cliente desde su teléfono.
	@Post('customers')
	createCustomer(@Body() body: { phone: string }) {
		return this.chatCustomerService.createCustomerByPhone(body.phone);
	}

	// Guarda los cambios del cliente seleccionado.
	@Patch('customers/:id')
	updateCustomer(@Param('id') id: string, @Body() body: {
		fullName?: string;
		phone?: string;
		telegramChatId?: string | null;
		address?: string;
		internetPlan?: string;
	}) {
		return this.chatCustomerService.updateCustomer(id, body);
	}
}
