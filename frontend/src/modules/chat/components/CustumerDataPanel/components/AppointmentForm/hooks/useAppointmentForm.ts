import React from 'react';
import type { AppointmentData } from '../types/types';

interface UseAppointmentFormProps {
  appointmentData: AppointmentData;
  onAppointmentDataChange: (data: AppointmentData) => void;
  onSubmit: () => void | Promise<void>;
  status: string | null;
}

// Hook para manejar el estado y eventos del formulario de citas
export const useAppointmentForm = ({
  appointmentData,
  onAppointmentDataChange,
  onSubmit,
  status,
}: UseAppointmentFormProps) => {
  // Verificamos si la cita se está guardando o cargando
  const isSaving = status === 'Guardando...' || status === 'Cargando...';

  // Cambiar un campo genérico del formulario
  const handleChange = (field: keyof AppointmentData, value: string) => {
    onAppointmentDataChange({ ...appointmentData, [field]: value });
  };

  // Manejar el cambio de la hora (formato HH:mm)
  const handleTimeChange = (newHour: string, newMinute?: string) => {
    if (!newHour) return;

    // Si la hora ya viene con formato "HH:mm"
    if (typeof newHour === 'string' && newHour.includes(':')) {
      handleChange('time', newHour.trim());
      return;
    }

    // Si recibimos hora y minutos por separado
    const cleanHour = newHour.replace(/\D/g, '');
    const cleanMinute = newMinute ? newMinute.replace(/\D/g, '') : '00';

    if (!cleanHour) return;

    // Aseguramos que siempre tengan 2 dígitos (ej. "09:05")
    const hourFormatted = cleanHour.padStart(2, '0');
    const minuteFormatted = cleanMinute.padStart(2, '0');
    const formattedTime = `${hourFormatted}:${minuteFormatted}`;

    handleChange('time', formattedTime);
  };

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onSubmit) onSubmit();
  };

  return {
    isSaving,
    handleChange,
    handleTimeChange,
    handleSubmit,
  };
};