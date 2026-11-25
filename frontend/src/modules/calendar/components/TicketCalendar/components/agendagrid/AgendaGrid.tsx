/* AgendaGrid.tsx */
import React from 'react';
import { type Ticket } from '../../types/calendar.types';
import { HOURS } from '../../hooks/useTicketCalendar';
import './AgendaGrid.css';
interface AgendaGridProps {
  getTicketsForHour: (hour: number) => Ticket[]; /*Función para filtrar y obtener los tickets*/ 
  onSlotClick: (slotTickets: Ticket[], hour: number) => void;
  onTicketClick: (ticket: Ticket) => void;
}

//Normaliza el estado del ticket y retorna la clase CSS
const getTicketStatusClass = (status?: string) => {
  const normalized = String(status || '').toUpperCase();
  
  if (['COMPLETED', 'COMPLETADO', 'DONE', 'RESOLVED', 'CLOSED'].includes(normalized)) {
    return 'ticket-status-completed';
  }
  if (['CANCELLED', 'CANCELADO', 'CANCELED'].includes(normalized)) {
    return 'ticket-status-cancelled';
  }
  return 'ticket-status-pending';
};

/*
 Componente que renderiza la vista en agenda horaria diaria del calendario, organizando los tickets por franjas de horas e interacciones táctiles.
 */
export const AgendaGrid: React.FC<AgendaGridProps> = ({
  getTicketsForHour,
  onSlotClick,
  onTicketClick,
}) => (
  <div className="agenda-grid">
    <div className="agenda-time-column">
      {HOURS.map((hour) => (
        <div key={hour} className="agenda-time-slot">{`${hour}:00`}</div>
      ))}
    </div>

    <div className="agenda-events-column">
      {HOURS.map((hour) => {
        const slotTickets = getTicketsForHour(hour);
        const hasTickets = slotTickets.length > 0;

        return (
          <div
            key={hour}
            className={`agenda-slot ${hasTickets ? 'agenda-slot-has-ticket' : ''}`}
            onClick={(e) => {
              // Previene que se dispare si el clic fue dentro de la tarjeta
              if (e.target === e.currentTarget) {
                onSlotClick(slotTickets, hour);
              }
            }}
          >
            {hasTickets &&
              slotTickets.map((ticket) => {
                const customerName =
                  (ticket as any).customer?.fullName ||
                  (ticket as any).customerName ||
                  (ticket as any).customer?.name ||
                  (ticket as any).clientName ||
                  'Sin cliente';

                return (
                  <button
                    key={ticket.id}
                    type="button"
                    className={`agenda-ticket ${getTicketStatusClass(ticket.status)}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      onTicketClick(ticket);
                    }}
                  >
                    <div className="agenda-ticket-title">{ticket.title}</div>
                    <div className="agenda-ticket-info">{customerName}</div>
                  </button>
                );
              })}
          </div>
        );
      })}
    </div>
  </div>
);

export default AgendaGrid;