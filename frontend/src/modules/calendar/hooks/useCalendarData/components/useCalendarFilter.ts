import { useMemo } from 'react';
import { type UserOption } from '../../../api/users.api';
import { type Ticket } from '../../../types/calendar.types';

/**
 * Custom hook para filtrar la lista de tickets según el técnico seleccionado.
 */
export const useCalendarFilter = (
  tickets: Ticket[],
  technicianFilter: string,
  techUsers: UserOption[]
) => {
  const filteredTickets = useMemo(() => {
    return tickets.filter((t: any) => {
      if (!technicianFilter || technicianFilter === 'ALL' || technicianFilter === '') {
        return true;
      }

      const selectedTechUser = techUsers.find(
        (u) => String(u.id) === String(technicianFilter) || u.fullName === technicianFilter
      );

      const filterId = selectedTechUser ? String(selectedTechUser.id) : String(technicianFilter);
      const filterName = selectedTechUser ? selectedTechUser.fullName : String(technicianFilter);

      const ticketTechId = String(t.technicianId ?? t.technician?.id ?? t.assignedTech?.id ?? '');
      const ticketTechName = t.assignedTech?.fullName || t.technicianName || t.technician?.fullName || '';

      return (
        ticketTechId === filterId ||
        ticketTechName.toLowerCase() === filterName.toLowerCase()
      );
    });
  }, [tickets, technicianFilter, techUsers]);

  return { filteredTickets };
};