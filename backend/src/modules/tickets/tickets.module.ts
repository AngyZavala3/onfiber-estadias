import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { TicketsController } from './tickets.controller';
import { TicketsGateway } from './tickets.gatway';
import { PrismaModule } from '../../prisma/prisma.module';
import { AuditModule } from '../../common/audit/audit.module';
import { TicketWorkflowService } from './services/ticket-workflow.service';

@Module({
  imports: [PrismaModule, AuditModule],
  controllers: [TicketsController],
  providers: [TicketsService, TicketsGateway, TicketWorkflowService],
  exports: [TicketsService, TicketsGateway],
})
export class TicketsModule {}