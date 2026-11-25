/* src/modules/calendar/CalendarPage.tsx */
import { useEffect } from 'react';
import { CalendarHeader } from './components/CalendarHeader/CalendarHeader';
import { CalendarMetrics } from './components/CalendarMetrics/CalendarMetrics';
import { CalendarLeftSidebar } from './components/CalendarLeftSidebar/CalendarLeftSidebar';
import { CalendarMainView } from './components/CalendarMainView/CalendarMainView';
import { useCalendarData } from './hooks/useCalendarData/useCalendarData';
import { type Ticket } from './types/calendar.types';
import './CalendarPage.css';

export const CalendarPage = () => {
  // Extracción del estado global del calendario y filtros desde el Custom Hook
  const {
    filteredTickets,
    loading,
    error,
    selectedSupport,
    setSelectedSupport,
    technicianFilter,
    setTechnicianFilter,
    selectedDate,
    setSelectedDate,
    supportOptions,
    technicianOptions,
    metrics,
    refetch,
  } = useCalendarData();

  /*Permite sincronizar y re-consultar la API automáticamente cuando se crean o modifican
  tickets desde otros componentes o modales dentro de la aplicación.
   */
  useEffect(() => {
    const handleRefresh = () => {
      if (typeof refetch === 'function') {
        refetch();
      }
    };

    // Registro de los event listeners globales
    window.addEventListener('ticketCreated', handleRefresh);
    window.addEventListener('ticketUpdated', handleRefresh);

    
    // Limpieza de listeners al desmontar el componente para prevenir memory leaks
    return () => {
      window.removeEventListener('ticketCreated', handleRefresh);
      window.removeEventListener('ticketUpdated', handleRefresh);
    };
  }, [refetch]);

  const handleSelectTicket = (_ticket: Ticket) => {
    // Manejo de selección de ticket
  };

  // Renderizado condicional para estados de carga y error de red
  if (loading) return <div className="calendar-status">Cargando a...</div>;
  if (error) return <div className="calendar-status error">Error: {error}</div>;

  return (
    <div className="checkfy-calendar-wrapper">
      <CalendarHeader />

      {/* Se pasa la métrica de canceladas */}
      <CalendarMetrics
        total={metrics.total}
        pending={metrics.pending}
        completed={metrics.completed}
        cancelled={metrics.cancelled}
      />

      <div className="calendar-main-layout">
        <div className="calendar-grid-layout">
          <CalendarLeftSidebar
            supportOptions={supportOptions}
            selectedSupport={selectedSupport}
            onSelectSupport={setSelectedSupport}
            technicianOptions={technicianOptions}
            technicianFilter={technicianFilter}
            onSelectTechnician={setTechnicianFilter}
            filteredTickets={filteredTickets}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />

          <CalendarMainView
            filteredTickets={filteredTickets}
            selectedDate={selectedDate}
            onSelectTicket={handleSelectTicket}
          />
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;