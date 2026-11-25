import type { Customer } from '../types/chat.types';
import { buildUrl } from '../../../api/base';

// Interfaz para definir los datos que necesitamos al agendar una cita o ticket
export interface AppointmentPayload {
  title?: string;
  subject?: string;
  description?: string;
  scheduledDate?: string;
  scheduledAt?: string;
  cost?: number;
  duration?: number;
  estimatedTime?: number;
  status?: string;
  assignedTechId?: number;
  technicianId?: number;
  customerId?: number;
  contractId?: number;
  [key: string]: any;
}

// 1. FUNCIÓN PARA CREAR UN CLIENTE NUEVO CON SU TELÉFONO
export const createCustomerApi = async (phone: string): Promise<Customer> => {
  // Generamos la URL completa para llamar a la API
  const endpoint = buildUrl('/chat/customers');

  // Hacemos la petición POST al servidor enviando el teléfono en JSON
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone }),
  });

  // Si la respuesta no es correcta ( status distinto de 200/201 ), lanzamos un error
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Error ${response.status}: ${errorText || 'Error al crear cliente'}`);
  }

  // Convertimos la respuesta del servidor a formato JSON y la retornamos
  const data = await response.json();
  return data as Customer;
};

// 2. FUNCIÓN PARA ACTUALIZAR LOS DATOS DEL CLIENTE
export const updateCustomerApi = async (customer: Customer): Promise<Customer> => {
  const cleanId = customer.id;
  const endpoint = buildUrl(`/chat/customers/${cleanId}`);

  console.log('Enviando PATCH a:', endpoint, 'Payload:', customer);

  // Enviamos los datos actualizados mediante PATCH
  const response = await fetch(endpoint, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: customer.fullName,
      address: customer.address,
      phone: customer.phone,
      telegramChatId: customer.telegramChatId ? String(customer.telegramChatId) : null,
      internetPlan: customer.internetPlan,
      lastPaymentDate: customer.lastPaymentDate || null,
      lastPaymentStatus: customer.lastPaymentStatus || null,
    }),
  });

  // Revisamos si el servidor devolvió algún error al actualizar
  if (!response.ok) {
    const errorText = await response.text();
    console.error('❌ Respuesta de error del servidor:', errorText);
    throw new Error(`Error ${response.status}: ${errorText || 'Error actualizando cliente'}`);
  }

  // Retornamos el cliente con sus datos ya guardados
  const result = await response.json();
  console.log('✅ Respuestas recibidas de PostgreSQL:', result);
  return result as Customer;
};

// 3. FUNCIÓN PARA AGENDAR UNA CITA / TICKET TÉCNICO
export const scheduleAppointmentApi = async (payload: AppointmentPayload) => {
  // Petición al endpoint de tickets para guardar la cita
  const response = await fetch(buildUrl('/tickets'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  // Si ocurre un fallo de validación en NestJS (por ejemplo campos faltantes)
  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    console.error('❌ Validación NestJS fallida (Error 400):', errorBody);

    // Extraemos el mensaje de error o tomamos uno por defecto
    const message = Array.isArray(errorBody?.message)
      ? errorBody.message.join(', ')
      : errorBody?.message || 'Error de validación en el servidor';

    throw new Error(message);
  }

  // Retornamos la respuesta enviada por la API
  return await response.json().catch(() => true);
};