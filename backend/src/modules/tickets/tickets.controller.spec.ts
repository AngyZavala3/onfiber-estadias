import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('TicketsController', () => {
  it('cancels the ticket with the supplied closing report', async () => {
    const ticketsService = {
      completeTicket: jest.fn().mockResolvedValue({ id: 7, status: 'CANCELLED' }),
    } as unknown as TicketsService;
    const controller = new TicketsController(ticketsService, {} as PrismaService);

    await expect(controller.cancel('7', { closingReport: 'Cliente canceló' })).resolves.toEqual({
      id: 7,
      status: 'CANCELLED',
    });
    expect(ticketsService.completeTicket).toHaveBeenCalledWith(7, {
      closingReport: 'Cliente canceló',
      status: 'CANCELLED',
    });
  });
});