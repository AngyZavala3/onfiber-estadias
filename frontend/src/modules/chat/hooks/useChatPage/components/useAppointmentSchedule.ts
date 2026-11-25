import { scheduleAppointmentApi } from '../../../api/chatpage.api';


// Hook para programar citas o tickets de soporte para el cliente activo

export const useAppointmentSchedule = (selectedCustomerId: string | null) => {
  const handleScheduleAppointment = async (payload: any) => {
    if (!selectedCustomerId || selectedCustomerId === 'empty') return false;

    const formattedPayload: Record<string, any> = { 
      ...payload, 
      customerId: selectedCustomerId 
    };

    if (payload?.date && payload?.time) {
      const datePart = typeof payload.date === 'string'
        ? payload.date.split('T')[0]
        : new Date(payload.date).toISOString().split('T')[0];

      const [h = '00', m = '00'] = payload.time.split(':');
      const formattedTime = `${h.padStart(2, '0')}:${m.padStart(2, '0')}:00`;

      const localDateTime = `${datePart}T${formattedTime}`;

      formattedPayload.scheduledAt = localDateTime;
      formattedPayload.scheduledDate = localDateTime;
      formattedPayload.date = localDateTime;
    }

    // Casteo directo a 'any' para evitar que TypeScript bloquee la llamada
    return scheduleAppointmentApi(formattedPayload as any);
  };

  return { handleScheduleAppointment };
};