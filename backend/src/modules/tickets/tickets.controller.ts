import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { PrismaService } from '../../prisma/prisma.service';
import type { CompleteTicketData } from './services/ticket-workflow.types';

@Controller('tickets')
export class TicketsController {
  constructor(
    private readonly ticketsService: TicketsService,
    private readonly prisma: PrismaService
  ) {}

  @Post()
  async create(@Body() body: any) {
    // Try to find a valid support user, or use a default one
    let userId = body.userId;
    
    if (!userId) {
      // Try to find any support user to use as default
      try {
        const supportUser = await this.prisma.user.findFirst({
          where: { role: 'SUPPORT' }
        });
        userId = supportUser?.id || null;
      } catch (error) {
        console.error('Error finding default support user:', error);
      }
    }
    
    if (!userId) {
      return { error: 'No se encontró usuario de soporte válido', statusCode: 400 };
    }
    
    return this.ticketsService.createTicket(userId, body);
  }

  @Get()
  async findAll() {
    return this.ticketsService.findAll();
  }

  @Patch(':id/complete')
  async complete(
    @Param('id') id: string, 
    @Body() body: CompleteTicketData
  ) {
    // Convertimos 'id' a Number para solucionar el error de TypeScript (TS2345)
    return this.ticketsService.completeTicket(Number(id), body);
  }

  // Permite cancelar un ticket desde la agenda.
  @Patch(':id')
  cancel(@Param('id') id: string, @Body() body: { closingReport?: string; technicianId?: string }) {
    return this.ticketsService.completeTicket(Number(id), {
      ...body,
      status: 'CANCELLED',
    });
  }
}