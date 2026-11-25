// src/modules/payments/api/payment.api.ts
import { type Payment } from '../PaymentHistoryTable/types/types';

/*URL base del endpoint para la gestión de transacciones de pagos en la API REST. */
const API_URL = 'http://localhost:3001/api/payments';

/*Servicio de infraestructura para consumir las APIs del módulo de pagos.
 -Centraliza la comunicación asíncrona y la normalización de la entidad Payment.*/
export const paymentService = {
  /*Obtiene la lista completa del historial de pagos desde la base de datos (PostgreSQL).
   -Realiza una normalización defensiva para garantizar que las relaciones 'customer' y 'contract' estén correctamente mapeadas en la UI.
   - {Promise<Payment[]>} Promesa que resuelve a un arreglo con la lista de pagos procesados.
   - {Error} Si la petición HTTP falla o la ruta no responde adecuadamente.*/
  async getPayments(): Promise<Payment[]> {
    const response = await fetch(API_URL);
    // Verificación del estado de la respuesta HTTP
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: Ruta no encontrada`);
    }
    const data = await response.json();
    // Normalización defensiva de payload para evitar nulos en cascada
    return data.map((item: any) => ({
      ...item,
      customer: item.customer || item.contract?.customer || { fullName: 'Sin Cliente' },
      contract: item.contract || undefined,
    }));
  },
  /*Registra una nueva transacción de pago en la base de datos.
   - {Object} paymentData: DTO con los datos necesarios para procesar el abono o transacción.
   - {number} paymentData.amount: Monto económico cobrado.
   - {string} paymentData.concept: Concepto o motivo de la transacción.
   - {string} paymentData.paymentMethod: Método utilizado.
   - {string} [paymentData.cardNumber]: Últimos dígitos o referencia de la tarjeta.
   - {Promise<Payment>} Promesa que resuelve al registro del nuevo pago generado por el backend.
   - {Error} Si ocurre un fallo en el procesamiento de la transacción.
   */
  async createPayment(paymentData: {
    contractId: number;
    amount: number;
    concept: string;
    paymentMethod: string;
    cardNumber?: string;
  }): Promise<Payment> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      throw new Error('Error al registrar el pago');
    }

    return await response.json();
  },
};