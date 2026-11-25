import { type Ticket } from '../../../types/calendar.types';

export interface TicketCalendarProps {
  tickets: Ticket[];
  onSelectTicket?: (ticket: Ticket) => void;
  selectedDate: Date | null;
  onSaveTicket?: () => void;
}

export { type Ticket };