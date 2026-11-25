import { useState, useMemo } from 'react';
import { type Ticket } from '../types/calendar.types';

export const useTicketFilter = (tickets: Ticket[]) => {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [technicianFilter, setTechnicianFilter] = useState<string>('ALL');

  const filteredTickets = useMemo(() => {
    if (!tickets || !Array.isArray(tickets)) return [];

    return tickets.filter((ticket: any) => {
      // 1. Filtrado por estado 
      const matchesStatus =
        statusFilter === 'ALL' ||
        ticket.status?.toUpperCase() === statusFilter.toUpperCase();

      // 2. Extraer el nombre del técnico de cualquier estructura posible
      const techName =
        ticket.assignedTech?.fullName ||
        ticket.technicianName ||
        ticket.technician;

      // 3. Filtrado por técnico
      const matchesTechnician =
        technicianFilter === 'ALL' || techName === technicianFilter;

      return matchesStatus && matchesTechnician;
    });
  }, [tickets, statusFilter, technicianFilter]);

  return {
    statusFilter,
    setStatusFilter,
    technicianFilter,
    setTechnicianFilter,
    filteredTickets,
  };
};