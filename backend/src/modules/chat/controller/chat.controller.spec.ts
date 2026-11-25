import { ChatController } from './chat.controller';
import { ChatCustomerService } from '../services/chat-customer.service';

describe('ChatController', () => {
  const customerService = {
    getTelegramConversations: jest.fn(),
    createCustomerByPhone: jest.fn(),
    updateCustomer: jest.fn(),
  } as unknown as ChatCustomerService;
  const controller = new ChatController(customerService);

  beforeEach(() => jest.clearAllMocks());

  it('returns the Telegram conversations', async () => {
    const conversations = [{ id: '3', fullName: 'Cliente' }];
    jest.spyOn(customerService, 'getTelegramConversations').mockResolvedValue(conversations as never);

    await expect(controller.getTelegramConversations()).resolves.toBe(conversations);
  });

  it('creates a customer with the submitted phone', async () => {
    const customer = { id: 3, phone: '5551234' };
    jest.spyOn(customerService, 'createCustomerByPhone').mockResolvedValue(customer as never);

    await expect(controller.createCustomer({ phone: '5551234' })).resolves.toBe(customer);
    expect(customerService.createCustomerByPhone).toHaveBeenCalledWith('5551234');
  });

  it('updates the selected customer', async () => {
    const changes = { fullName: 'Cliente actualizado' };
    jest.spyOn(customerService, 'updateCustomer').mockResolvedValue(changes as never);

    await expect(controller.updateCustomer('3', changes)).resolves.toBe(changes);
    expect(customerService.updateCustomer).toHaveBeenCalledWith('3', changes);
  });
});