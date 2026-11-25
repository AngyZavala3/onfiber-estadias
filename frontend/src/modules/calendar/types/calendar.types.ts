
export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: string;
  scheduledDate: string;
  customer?: { fullName: string };
  assignedTech?: { fullName: string };
  createdBySupport: { fullName: string };
  estimatedTime?: string;
  cost?: number;
}

export interface CompleteTicketDTO {
  technicianId: string;
  closingReport: string;
}