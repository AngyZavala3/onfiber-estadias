import type { Customer as ChatCustomer } from '../../types/chat.types';

// Modelo de Cliente extendido con un número identificador opcional
export type Customer = ChatCustomer & {
  customerNumber?: string | number;
};

// Datos para el formulario de agendamiento de citas
export interface AppointmentData {
  date: string;
  time: string;
  service: string;
  technician: string;
  description: string;
  duration: string;
  cost: string;
}

// Datos para el formulario de edición de información del cliente
export interface CustomerFormData {
  fullName: string;
  address: string;
  phone: string;
  telegramChatId: string;
  internetPlan: string;
  lastPaymentDate: string;
  lastPaymentStatus: string;
}

// Datos que se envían al servidor para registrar la cita
export interface AppointmentPayload {
  customerId: string | number;
  title: string;
  description: string;
  scheduledDate: string;
  technicianName?: string;
}

// Props que reciben los componentes del panel de datos del cliente
export interface CustomerProps {
  customer: Customer;
  onSaveCustomer?: (updatedCustomer: Customer) => void;
  onScheduleAppointment?: (appointmentData: any) => Promise<void> | void;
}