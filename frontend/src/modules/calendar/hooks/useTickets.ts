import { useState, useEffect, useCallback } from 'react';
import { type Ticket } from '../types/calendar.types';
import { getTicketsApi, completeTicketApi } from '../components/TicketCalendar/api/tickets.api';

/*Custom Hook especializado en la gestión de la carga, actualización local y finalización de tickets dentro del calendario.*/
export const useTickets = () => {
  // Estados para controlar los datos de los tickets y la UI
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /*Petición asíncrona para obtener la lista de tickets desde la API. Memorizado con `useCallback` para evitar recreaciones innecesarias de la función.*/
  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTicketsApi();
      setTickets(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, []);

  // Función para insertar o actualizar localmente el estado del calendario al instante
  const addTicketLocally = useCallback((newTicket: Ticket) => {
    setTickets((prevTickets) => [...prevTickets, newTicket]);
  }, []);

  useEffect(() => {
    fetchTickets();

    // Callback para refrescar los tickets tras la creación de uno nuevo
    const handleTicketCreated = () => {
      setTimeout(() => {
        fetchTickets();
      }, 0);
    };

    window.addEventListener('ticketCreated', handleTicketCreated);
    return () => {
      window.removeEventListener('ticketCreated', handleTicketCreated);
    };
  }, [fetchTickets]);

  const completeTicket = async (
    ticketId: string,
    technicianId: string,
    closingReport: string
  ): Promise<boolean> => {
    try {
      await completeTicketApi(ticketId, { technicianId, closingReport });
      await fetchTickets();
      return true;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      return false;
    }
  };

  return {
    tickets,
    loading,
    error,
    refetch: fetchTickets,
    addTicketLocally,
    completeTicket,
  };
};