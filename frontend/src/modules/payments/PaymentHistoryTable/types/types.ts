/*Representa los datos generales del cliente o suscriptor.*/
export interface Customer {
  id?: number | string;
  fullName: string;
  phone?: string;
  address?: string;
}
/*Representa la suscripción o contrato de servicio asociado a un cliente.
 */
export interface Contract {
  id?: number | string;
  contractNumber?: string;
  address?: string;
  customer?: Customer;
}
/*Representa una transacción económica o registro de pago individual.
 */
export interface Payment {
  id: string | number;
  referenceNumber: string;
  amount: number;
  currency?: string;
  concept?: string;
  paymentMethod?: string;
  status: string;
  paidAt?: string;
  // Relaciones necesarias para leer domicilio y datos de cliente
  contract?: Contract;
  customer?: Customer;
}
/*Propiedades para el componente de tabla de historial de pagos.
 */
export interface PaymentHistoryTableProps {
  payments: Payment[];
}