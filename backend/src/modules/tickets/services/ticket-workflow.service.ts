import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { TicketStatus } from '@prisma/client';
import { PrismaService } from '../../../prisma/prisma.service';
import { AuditService } from '../../../common/audit/audit.service';
import { CompleteTicketData, CreateTicketData, TicketUser } from './ticket-workflow.types';

@Injectable()
export class TicketWorkflowService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async createTicket(
    userId: string | number,
    data: CreateTicketData,
  ) {
    const numericUserId = Number(userId);
    const supportUser = await this.prisma.user.findUnique({ where: { id: numericUserId } });
    if (!supportUser) {
      throw new NotFoundException('Usuario de soporte no encontrado');
    }

    // Usa el contrato enviado o busca el del cliente.
    let contractId = data.contractId ? Number(data.contractId) : undefined;
    if (!contractId && data.customerId) {
      const contract = await this.prisma.contract.findUnique({
        where: { customerId: Number(data.customerId) },
      });
      contractId = contract?.id;
    }

    if (!contractId) {
      throw new BadRequestException('El cliente seleccionado no tiene un contrato activo');
    }

    let assignedTechId: number | null = data.assignedTechId
      ? Number(data.assignedTechId)
      : data.technicianId
        ? Number(data.technicianId)
        : null;

    // Si no hay ID de técnico, intenta encontrarlo por nombre.
    if (data.technicianName && !assignedTechId) {
      const technician = await this.prisma.user.findFirst({
        where: { fullName: data.technicianName, role: 'TECHNICIAN' },
      });
      if (technician) assignedTechId = Number(technician.id);
    }

    const ticket = await this.prisma.workTicket.create({
      data: {
        contractId,
        assignedTechId,
        createdSupportId: numericUserId,
        title: data.title,
        description: data.description,
        scheduledDate: this.parseCalendarDate(data.scheduledDate),
        status: 'PENDING',
      },
    });

    await this.auditService.saveAudit(
      numericUserId,
      'TICKET_CREATED',
      'work_tickets',
      ticket.id,
      { assignedTechId },
    );
    return ticket;
  }

  async completeTicket(ticketId: number, data: CompleteTicketData, requestUser?: TicketUser) {
    const targetStatus = data.status || TicketStatus.DONE;
    const updatedTicket = await this.prisma.workTicket.update({
      where: { id: Number(ticketId) },
      data: { status: targetStatus, closingReport: data.closingReport },
    });

    // Guarda quién realizó el cambio para mantener el historial.
    const executionUserId = requestUser?.id || data.technicianId || data.userId;
    await this.auditService.saveAudit(
      executionUserId,
      targetStatus === 'CANCELLED' ? 'TICKET_CANCELLED' : 'TICKET_COMPLETED',
      'work_tickets',
      ticketId,
      { closingReport: data.closingReport },
    );
    return updatedTicket;
  }

  private parseCalendarDate(value: string): Date {
    // La agenda envía la fecha como YYYY-MM-DDTHH:mm o YYYY-MM-DD HH:mm.
    const match = String(value).match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})[T ]([0-9]{2}):([0-9]{2})(?::([0-9]{2}))?/);
    if (!match) {
      throw new BadRequestException('La fecha de la cita no es válida');
    }

    const [, year, month, day, hours, minutes, seconds = '0'] = match;
    return new Date(Date.UTC(
      Number(year), Number(month) - 1, Number(day), Number(hours), Number(minutes), Number(seconds),
    ));
  }
}
