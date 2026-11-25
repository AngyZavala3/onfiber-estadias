/* TicketCalendar.tsx */
import React, { useState } from 'react';
import { type TicketCalendarProps, type Ticket } from './types/calendar.types';
import { CalendarHeader } from './components/calendarheader/CalendarHeader';
import { AgendaGrid } from './components/agendagrid/AgendaGrid';
import { TicketModal } from './components/ticketmodal/TicketModal';
import { useTicketCalendar } from './hooks/useTicketCalendar';
import { completeTicketApi } from './api/tickets.api'; 
import './TicketCalendar.css';

export const TicketCalendar: React.FC<TicketCalendarProps> = (props) => {
  const { selectedDate } = props;

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Garantizar apertura pasando explícitamente el ticket
  const handleOpenModal = (ticket: Ticket) => {
    if (!ticket) return;
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  const { getTicketsForHour } = useTicketCalendar({
    ...props,
    onSelectTicket: handleOpenModal,
  });

  const handleUpdateStatus = async (
    ticketId: string | number,
    status: string,
    notes: string
  ) => {
    try {
      const cleanTicketId = String(ticketId).split(':')[0];
      const isCancellation = status === 'CANCELLED' || status === 'CANCELADO';

      const techId =
        (selectedTicket as any)?.technicianId ??
        (selectedTicket as any)?.assignedTech?.id ??
        (selectedTicket as any)?.technician?.id ??
        (selectedTicket as any)?.assignedToId;

      await completeTicketApi(cleanTicketId, {
        technicianId: techId ? String(techId).split(':')[0] : undefined,
        closingReport: notes || (isCancellation ? 'Cita cancelada.' : 'Trabajo realizado exitosamente.'),
        status: isCancellation ? 'CANCELLED' : status,
      } as any);

      if (selectedTicket) {
        selectedTicket.status = isCancellation ? 'CANCELLED' : status;
      }

      window.dispatchEvent(new Event('ticketCreated'));
      window.dispatchEvent(new Event('ticketUpdated'));

      if (typeof (props as any).onRefresh === 'function') {
        (props as any).onRefresh();
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error(`Error al actualizar estado del ticket (${status}):`, err);
    }
  };

  const monthLabel = selectedDate?.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="ticket-calendar-container">
      <CalendarHeader monthLabel={monthLabel} />

      <AgendaGrid
        getTicketsForHour={getTicketsForHour}
        onSlotClick={(slotTickets) => {
          if (slotTickets && slotTickets.length > 0) {
            handleOpenModal(slotTickets[0]);
          }
        }}
        onTicketClick={handleOpenModal}
      />

      {/* Renderizado defensivo de TicketModal */}
      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
};

