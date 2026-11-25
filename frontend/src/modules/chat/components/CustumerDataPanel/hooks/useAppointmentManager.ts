import { useState } from 'react';
import type { Customer } from '../../../types/chat.types';
import { scheduleAppointmentApi } from '../../../api/chatpage.api';

// Hook para controlar la creación de citas/tickets y el estado del modal
export const useAppointmentManager = (customer: Customer) => {
  // Estado para los campos del formulario de la cita
  const [appointmentData, setAppointmentData] = useState({
    date: '',
    time: '',
    service: '',
    technician: '',
    description: '',
    duration: '',
    cost: '',
  });

  const [appointmentStatus, setAppointmentStatus] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Función para guardar la nueva cita en el backend
  const handleAppointmentSubmit = async () => {
    try {
      setAppointmentStatus('Guardando...');

      // Obtenemos la fecha de hoy por defecto si el usuario no seleccionó una
      const today = new Date();
      const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0'),
      ].join('-');

      const rawDate = appointmentData.date || localToday;
      const timeInput = (appointmentData.time || '08:00').trim().toUpperCase();

      // Formateamos la hora y los minutos
      let hours = 8;
      let minutes = 0;

      const timeMatch = timeInput.match(/(\d{1,2}):(\d{2})/);
      if (timeMatch) {
        hours = parseInt(timeMatch[1], 10);
        minutes = parseInt(timeMatch[2], 10);
      }

      // Convertimos el formato AM/PM a formato de 24 horas
      const isPM = /\bPM\b/.test(timeInput);
      const isAM = /\bAM\b/.test(timeInput);

      if (isPM && hours < 12) hours += 12;
      else if (isAM && hours === 12) hours = 0;

      const formattedHours = String(hours).padStart(2, '0');
      const formattedMinutes = String(minutes).padStart(2, '0');
      const scheduledDate = `${rawDate}T${formattedHours}:${formattedMinutes}:00`;

      // Obtenemos el ID del cliente de forma segura
      const validCustomerId = Number(customer?.id || (customer as any)?.contractId || 0);

      // Limpiamos el ID del técnico si fue seleccionado
      const parsedTechId = Number(appointmentData.technician);
      const assignedTechId = !isNaN(parsedTechId) && parsedTechId > 0 ? parsedTechId : undefined;

      // Limpiamos texto sobrante en la duración (ej: "20min" -> 20)
      const cleanDuration = Number(String(appointmentData.duration).replace(/\D/g, '')) || 12;

      // Limpiamos símbolos o letras del costo (ej: "$120" -> 120)
      const cleanCost = Number(String(appointmentData.cost).replace(/[^\d.]/g, '')) || 0;

      // Preparamos el paquete de datos para la API
      const payload = {
        title: appointmentData.service || 'Nueva Cita',
        description: appointmentData.description || '',
        scheduledDate,
        cost: cleanCost,
        duration: cleanDuration,
        status: 'PENDING',
        assignedTechId,
        customerId: validCustomerId,
        contractId: (customer as any)?.contractId ? Number((customer as any).contractId) : undefined,
      };

      console.log('Payload enviado a /api/tickets:', payload);

      // Enviamos la petición a través del servicio API
      const success = await scheduleAppointmentApi(payload as any);

      if (!success) {
        throw new Error('No se pudo guardar la cita en el servidor');
      }

      // Avisamos a la app que se creó un ticket y cerramos el modal
      window.dispatchEvent(new Event('ticketCreated'));
      setAppointmentStatus(null);
      setIsModalOpen(false);
    } catch (err: any) {
      console.error('Error al guardar cita:', err);
      setAppointmentStatus(`Error: ${err.message || 'Internal Server Error'}`);
    }
  };

  return {
    appointmentData,
    setAppointmentData,
    appointmentStatus,
    isModalOpen,
    setIsModalOpen,
    handleAppointmentSubmit,
  };
};