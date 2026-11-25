//Estructura de datos para la creación o edición de una cita/ticket agendado.

export interface AppointmentData {
  /** Fecha programada en formato ("2026-09-10") */
  date: string;
  time: string;
  service: string;
  /** Identificador o nombre del técnico asignado a la cita */
  technician: string;
  description: string;
  duration: string;
  cost: string;
}

/*Propiedades del componente de formulario de agendamiento de citas.*/
export interface AppointmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  /** Estado actual de los campos del formulario */
  appointmentData: AppointmentData;
  /** Callback ejecutado al modificar cualquier campo del formulario para actualizar el estado padre */
  onAppointmentDataChange: (data: AppointmentData) => void;
  /*Callback ejecutado al enviar el formulario (soporta funciones síncronas o asíncronas) */
  onSubmit: () => void | Promise<void>;
  /*Mensaje de estado, error o confirmación durante el proceso de guardado */
  status: string | null;
}