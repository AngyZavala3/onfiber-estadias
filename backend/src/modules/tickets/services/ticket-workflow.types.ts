import { TicketStatus } from '@prisma/client';

export interface CreateTicketData {
  contractId?: string | number;
  customerId?: string | number;
  assignedTechId?: string | number;
  technicianId?: string | number;
  title: string;
  description: string;
  scheduledDate: string;
  technicianName?: string;
}

export interface CompleteTicketData {
  status?: TicketStatus;
  closingReport?: string;
  technicianId?: string | number;
  userId?: string | number;
}

export interface TicketUser {
  id?: string | number;
}
