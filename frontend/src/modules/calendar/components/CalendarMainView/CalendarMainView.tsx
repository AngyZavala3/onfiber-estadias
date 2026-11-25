import React from 'react';
import { TicketCalendar } from '../TicketCalendar/TicketCalendar';
import { type Ticket } from '../../types/calendar.types';

interface CalendarMainViewProps {
  filteredTickets: Ticket[];
  selectedDate: Date | null;
  onSelectTicket: (ticket: Ticket) => void;
}

export const CalendarMainView: React.FC<CalendarMainViewProps> = ({
  filteredTickets,
  selectedDate,
  onSelectTicket,
}) => {
  return (
    <div className="right-column">
      <TicketCalendar
        tickets={filteredTickets}
        selectedDate={selectedDate}
        onSelectTicket={onSelectTicket}
      />
    </div>
  );
};