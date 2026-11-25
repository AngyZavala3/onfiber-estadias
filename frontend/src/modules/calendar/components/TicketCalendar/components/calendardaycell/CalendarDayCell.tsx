import React from 'react';
import { type Ticket } from '../../types/calendar.types';
import './CalendarDayCell.css';
import { isToday } from '../../utils/date.utils';
import { TicketBadge } from '../ticketbadge/TicketBadge';

interface CalendarDayCellProps {
  date: Date | null; /*Objeto Date que representa el día a renderizar*/ 
  tickets: Ticket[]; /*Lista de tickets o citas correspondientes*/ 
  onTicketClick: (ticket: Ticket) => void;
}

/*
 Componente que representa una celda individual dentro de la vista mensual del calendario.
 Muestra el número del día, destaca el día actual y lista los tickets asociados.
 */
export const CalendarDayCell: React.FC<CalendarDayCellProps> = ({
  date,
  tickets,
  onTicketClick,
}) => {
  if (!date) return <div className="calendar-day-cell empty" />;

  return (
    /* Aplica la clase 'is-today' dinámicamente si la fecha de la celda coincide con el día actual */
    <div className={`calendar-day-cell ${isToday(date) ? 'is-today' : ''}`}>
      <span className="day-number">{date.getDate()}</span>
      <div className="day-tickets-list">
        {tickets.map((ticket) => (
          <TicketBadge key={ticket.id} ticket={ticket} onClick={onTicketClick} />
        ))}
      </div>
    </div>
  );
};