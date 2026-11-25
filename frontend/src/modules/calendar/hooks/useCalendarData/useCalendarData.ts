/* src/modules/calendar/hooks/useCalendarData.ts */
import { useState, useMemo, useEffect } from 'react';
import { useTickets } from '../useTickets';
import { useCalendarUsers } from './components/useCalendarUsers';
import { useCalendarFilter } from './components/useCalendarFilter';
import { useCalendarMetrics } from './components/useCalendarMetrics';
import { type Ticket } from '../../types/calendar.types';

/**
 * Helper para normalizar la cadena de fecha recibida del backend.
 */
const normalizeTicketDate = (dateString: string): string => {
  if (!dateString) return '';
  const str = String(dateString).trim();

  const dateMatch = str.match(/(\d{4}-\d{2}-\d{2})/);
  const timeMatch = str.match(/(\d{2}):(\d{2})/);

  if (!dateMatch) return str;

  const cleanDate = dateMatch[1];
  const hours = timeMatch ? timeMatch[1] : '09';
  const minutes = timeMatch ? timeMatch[2] : '00';

  return `${cleanDate}T${hours}:${minutes}:00`;
};

/*
 Hook principal del calendario, llamadas a APIs de usuarios, filtrado y cálculo de métricas.
 */
export const useCalendarData = () => {
  // Estados locales de la UI
  const [selectedSupport, setSelectedSupport] = useState<string>('ALL');
  const [technicianFilter, setTechnicianFilter] = useState<string>('ALL');
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  // Obtención de datos del backend
  const { tickets: rawTickets = [], loading, error, refetch } = useTickets() as any;

  //  Sub-hook Carga de usuarios y opciones
  const { techUsers, supportOptions, technicianOptions } = useCalendarUsers();

  // Sanitización de tickets
  const tickets: Ticket[] = useMemo(() => {
    return rawTickets.map((ticket: any) => ({
      ...ticket,
      scheduledDate: normalizeTicketDate(ticket.scheduledDate || ticket.date),
    }));
  }, [rawTickets]);

  // Sub-hook Filtrado
  const { filteredTickets } = useCalendarFilter(tickets, technicianFilter, techUsers);

  // Sub-hook Métricas
  const { metrics } = useCalendarMetrics(tickets);

  // Escucha de eventos globales para actualización en tiempo real
  useEffect(() => {
    const handleTicketChanged = () => {
      if (typeof refetch === 'function') refetch();
    };

    window.addEventListener('ticketCreated', handleTicketChanged);
    window.addEventListener('ticketUpdated', handleTicketChanged);

    return () => {
      window.removeEventListener('ticketCreated', handleTicketChanged);
      window.removeEventListener('ticketUpdated', handleTicketChanged);
    };
  }, [refetch]);

  return {
    tickets,
    filteredTickets,
    loading,
    error,
    refetch,
    selectedSupport,
    setSelectedSupport,
    technicianFilter,
    setTechnicianFilter,
    selectedDate,
    setSelectedDate,
    supportOptions,
    technicianOptions,
    metrics,
  };
};