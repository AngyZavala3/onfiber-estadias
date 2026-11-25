import React from 'react';
import { type Ticket } from '../../types/calendar.types';
import './TicketBadge.css';

interface TicketBadgeProps {
  ticket: Ticket; /*Objeto de ticket que contiene la información*/
  onClick: (ticket: Ticket) => void;
}

/*
 Componente UI en forma de tarjeta para representar 
 individualmente un ticket dentro de las celdas del calendario.
 */
export const TicketBadge: React.FC<TicketBadgeProps> = ({ ticket, onClick }) => {
  // Extracción del nombre del técnico asignado con fallback para asignaciones pendientes
  const techName = ticket.assignedTech?.fullName ?? 'Sin técnico';

  return (
    <div
      className={`ticket-badge badge-${ticket.status.toLowerCase()}`}
      onClick={() => onClick(ticket)}
      title={`${ticket.title} - Creado por: ${ticket.createdBySupport?.fullName ?? 'N/A'}`}
    >
      <div className="ticket-badge-header">
        <span className="ticket-badge-dot" />
        <span className="ticket-badge-title">{ticket.title}</span>
      </div>
      <span className="ticket-badge-tech">{techName}</span>
      <span className="ticket-badge-support">
        por {ticket.createdBySupport?.fullName ?? '-'}
      </span>
    </div>
  );
};