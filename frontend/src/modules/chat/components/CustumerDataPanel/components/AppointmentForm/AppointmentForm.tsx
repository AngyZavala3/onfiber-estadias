import React from 'react';
import './AppointmentForm.css';
import type { AppointmentFormProps } from './types/types';
import { Modal } from './components/modal/Modal';
import { FormField } from './components/formfield/FormField';
import { TimeSelector } from './components/TimeSelector/TimeSelector';
import { TechnicianSelect } from './components/TechnicianSelect/TechnicianSelect';
import { AppointmentMetaFields } from './components/AppointmentMetaFields/AppointmentMetaFields';
import { AppointmentActions } from './components/AppointmentActions/AppointmentActions';
import { useTechnicians } from './hooks/useTechnicians';
import { useAppointmentForm } from './hooks/useAppointmentForm';

/**
 * Componente principal del formulario de agendamiento de citas.
 * Actúa únicamente como una vista declarativa componiendo los sub-componentes.
 */
export const AppointmentForm: React.FC<AppointmentFormProps> = (props) => {
  const { isOpen, onClose, appointmentData, status } = props;

  const { technicians, loading: loadingTechnicians } = useTechnicians(isOpen);
  const { isSaving, handleChange, handleTimeChange, handleSubmit } = useAppointmentForm(props);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agendar Cita">
      <form onSubmit={handleSubmit} noValidate>
        <FormField
          label="Fecha"
          type="date"
          value={appointmentData.date}
          onChange={(val) => handleChange('date', val)}
        />

        <TimeSelector
          timeValue={appointmentData.time}
          onChange={handleTimeChange}
          disabled={isSaving}
        />

        <FormField
          label="Qué se va a hacer"
          value={appointmentData.service}
          placeholder="Servicio o tarea"
          onChange={(val) => handleChange('service', val)}
        />

        <TechnicianSelect
          value={appointmentData.technician}
          technicians={technicians}
          loading={loadingTechnicians}
          disabled={isSaving}
          onChange={(val) => handleChange('technician', val)}
        />

        <FormField
          label="Descripción / Notas"
          isTextarea
          value={appointmentData.description}
          placeholder="Detalles adicionales"
          onChange={(val) => handleChange('description', val)}
        />

        <AppointmentMetaFields
          duration={appointmentData.duration}
          cost={appointmentData.cost}
          onChange={handleChange}
        />

        <AppointmentActions
          status={status}
          isSaving={isSaving}
          onClose={onClose}
        />
      </form>
    </Modal>
  );
};