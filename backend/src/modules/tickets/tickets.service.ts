import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { TicketWorkflowService } from './services/ticket-workflow.service';
import { CompleteTicketData, CreateTicketData, TicketUser } from './services/ticket-workflow.types';

@Injectable()
export class TicketsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ticketWorkflow: TicketWorkflowService,
  ) {}

  async createTicket(userId: string | number, data: CreateTicketData) {
    return this.ticketWorkflow.createTicket(userId, data);
  }

  async completeTicket(ticketId: number, data: CompleteTicketData, requestUser?: TicketUser) {
    return this.ticketWorkflow.completeTicket(ticketId, data, requestUser);
  }

  async findAll() {
    const tickets = await this.prisma.workTicket.findMany({
      include: {
        contract: {
          include: { customer: true },
        },
        assignedTech: true,
        createdBySupport: true,
        finishedByTech: true,
      },
      orderBy: { scheduledDate: 'asc' },
    });

    // Devuelve también el cliente en el nivel principal del ticket.
    return tickets.map((ticket) => ({
      ...ticket,
      customer: ticket.contract?.customer || null,
    }));
  }
}