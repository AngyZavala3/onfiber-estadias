import { useState, useEffect } from 'react';
import { type Ticket } from '../types/calendar.types';

export const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16];

interface UseTicketCalendarProps {
  tickets: Ticket[];
  selectedDate: Date | null;
  onSelectTicket?: (ticket: Ticket) => void;
  onSaveTicket?: (ticket: Ticket) => void;
  onRefresh?: () => void; 
}

export const useTicketCalendar = ({
  tickets = [],
  selectedDate,
  onSelectTicket,
  onSaveTicket,
  onRefresh,
}: UseTicketCalendarProps) => {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [selectedHour, setSelectedHour] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // LISTENERS DE EVENTOS GLOBALES DE REFRESCAMIENTO
  useEffect(() => {
    const handleReload = () => {
      if (typeof onRefresh === 'function') {
        onRefresh();
      }
    };

    window.addEventListener('ticketCreated', handleReload);
    window.addEventListener('ticketUpdated', handleReload);

    return () => {
      window.removeEventListener('ticketCreated', handleReload);
      window.removeEventListener('ticketUpdated', handleReload);
    };
  }, [onRefresh]);

  // 1. Convertir string/Date a objeto Date válido local
  const parseTicketDate = (rawDate: any): Date | null => {
    if (!rawDate) return null;
    const d = new Date(rawDate);
    return isNaN(d.getTime()) ? null : d;
  };

  // 2. Filtrar los tickets del día seleccionado 
  const ticketsForSelectedDay = selectedDate
    ? tickets.filter((t: any) => {
        const raw = t.scheduledDate || t.date;
        if (!raw) return false;

        // Extrae la parte de la fecha YYYY-MM-DD directamente de la cadena para evitar desfasamiento
        if (typeof raw === 'string' && raw.includes('T')) {
          const [datePart] = raw.split('T');
          const [year, month, day] = datePart.split('-').map(Number);
          return (
            year === selectedDate.getFullYear() &&
            month - 1 === selectedDate.getMonth() &&
            day === selectedDate.getDate()
          );
        }

        const ticketDate = parseTicketDate(raw);
        if (!ticketDate) return false;

        return (
          ticketDate.getFullYear() === selectedDate.getFullYear() &&
          ticketDate.getMonth() === selectedDate.getMonth() &&
          ticketDate.getDate() === selectedDate.getDate()
        );
      })
    : [];

  const handleTicketClick = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    onSelectTicket?.(ticket);
  };

  const handleSlotClick = (slotTickets: Ticket[], hour: number) => {
    // Si ya existe un ticket en ese horario, abre el detalle del ticket
    if (slotTickets.length > 0) {
      handleTicketClick(slotTickets[0]);
      return;
    }

    // Si el slot está vacío, abre el agendamiento para esa hora
    setSelectedTicket(null);
    setSelectedHour(hour);
    setIsModalOpen(true);
  };
  const handleSaveTicket = (ticket: Ticket) => {
    onSaveTicket?.(ticket);
    setSelectedTicket(ticket);
  };

  // 3. Obtener tickets por hora leyendo la hora local del objeto Date parsed
  const getTicketsForHour = (hour: number) =>
    ticketsForSelectedDay.filter((ticket: any) => {
      const raw = ticket.scheduledDate || ticket.date;
      if (!raw) return false;

      // Lee la hora directamente de la cadena ISO sin conversión UTC
      if (typeof raw === 'string' && raw.includes('T')) {
        const timePart = raw.split('T')[1];
        if (timePart) {
          const ticketHour = parseInt(timePart.split(':')[0], 10);
          return ticketHour === hour;
        }
      }

      const dateObj = parseTicketDate(raw);
      if (!dateObj) return false;

      return dateObj.getHours() === hour;
    });

  return {
    selectedTicket,
    selectedHour,
    isModalOpen,
    setIsModalOpen,
    getTicketsForHour,
    handleTicketClick,
    handleSlotClick,
    handleSaveTicket,
  };
};