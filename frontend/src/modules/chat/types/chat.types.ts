// Estados posibles para los pagos de los clientes
export type PaymentStatus = 'PAID' | 'PENDING' | 'OVERDUE';

// Estructura de los datos para crear o agendar una cita/ticket
export interface AppointmentPayload {
  customerId: string;
  title: string;
  scheduledDate: string;
  description?: string;
  estimatedTime?: string;
  cost?: number;
}

// Estructura de la información de un cliente
export interface Customer {
  id: string | number;
  customerNumber?: string | number;
  fullName: string;
  phone: string;
  address?: string;
  telegramChatId?: string | null;
  internetPlan?: string;
  lastPaymentDate?: string | null;
  lastPaymentStatus?: string | null;
  customer?: Customer; // Propiedad anidada opcional por si la API envía la entidad empaquetada
}

// Estructura de cada mensaje de chat (Web o Telegram)
export interface ChatMessage {
  id: string;
  text: string;
  senderType: 'CUSTOMER' | 'SUPPORT';
  createdAt: string;
  isFromTelegram?: boolean;
}

// Objeto que enviamos al backend por Socket para mandar un nuevo mensaje
export interface SendMessageDTO {
  customerId: string;
  text: string;
  userId: string;
  telegramChatId?: string;
}

// Objeto que enviamos al backend por Socket para unirme a la sala del cliente
export interface JoinChatDTO {
  customerId: string;
}