/*Representa la información básica del suscriptor o cliente final.*/
export interface Customer {
  id: number | string;
  fullName: string;
  phone?: string;
  telegramChatId?: string | null;
}
/*Representa la suscripción o contrato de servicio vinculado a un cliente.*/
export interface Contract {
  id: number | string;
  contractNumber: string;
  address: string;
  internetPlan?: string;
  customerId: number | string;
  customer?: Customer;
}
/*Representa una transacción o registro de pago procesado.*/
export interface Payment {
  id: number | string;
  referenceNumber: string;
  amount: number;
  currency: string;
  concept: string;
  paymentMethod: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'REFUNDED' | string;
  paidAt: string;
  contractId?: number | string;
  // Permite acceder mediante la relación anidada o fallback directo
  contract?: Contract;
  customer?: { 
    id?: number | string;
    fullName: string;
    address?: string;
  };
}
/*DTO (Data Transfer Object) para la creación de un nuevo registro de pago.*/
export interface CreatePaymentDTO {
  amount: number;
  currency?: string;
  concept: string;
  paymentMethod: string;
  contractId: number | string;
  cardNumber?: string;
  referenceNumber?: string;
}