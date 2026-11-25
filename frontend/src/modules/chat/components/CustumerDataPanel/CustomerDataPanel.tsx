import React from 'react';
import type { Customer } from '../../types/chat.types';
import { useCustomerPayment } from './hooks/useCustomerPayment';
import { useCustomerFormState } from './hooks/useCustomerFormState';
import { useAppointmentManager } from './hooks/useAppointmentManager';
import { PanelHeader } from './components/PanelHeader/PanelHeader';
import { PaymentCard } from './components/CustomerForm/components/PaymentCard/PaymentCard';
import { CustomerForm } from './components/CustomerForm/CustomerForm';
import { AppointmentForm } from './components/AppointmentForm/AppointmentForm';
import './CustomerDataPanel.css';

export interface CustomerProps {
  customer: Customer;
  onSaveCustomer?: (customer: Customer) => void;
}

/**
 * Panel lateral orquestador que compone la información del cliente,
 * estado de pagos y la creación de citas.
 */
export const CustomerDataPanel: React.FC<CustomerProps> = ({ customer, onSaveCustomer }) => {
  const isCustomerValid = Boolean(customer && customer.id && customer.id !== 'empty');

  const { paymentStatus, paymentDate } = useCustomerPayment({
    customerId: String(customer?.id || ''),
    initialStatus: customer?.lastPaymentStatus,
    initialDate: customer?.lastPaymentDate,
  });

  const { formData, handleFieldChange, handleCustomerSubmit } = useCustomerFormState(
    customer,
    onSaveCustomer
  );

  const {
    appointmentData,
    setAppointmentData,
    appointmentStatus,
    isModalOpen,
    setIsModalOpen,
    handleAppointmentSubmit,
  } = useAppointmentManager(customer);

  // Fallbacks seguros: Evalúa paymentStatus del hook, luego la prop del customer y asigna 'SIN PAGO' por defecto
  const finalStatus = paymentStatus || customer?.lastPaymentStatus || 'SIN PAGO';
  const finalDate = paymentDate || customer?.lastPaymentDate || null;

  return (
    <aside className="customer-data-panel">
      <PanelHeader customerId={customer.id} customerNumber={customer.customerNumber} />

      <CustomerForm
        formData={formData}
        onFormDataChange={handleFieldChange}
        onSubmit={handleCustomerSubmit}
      />

      <div className="appointment-trigger-container">
        <button
          type="button"
          className="btn btn-primary btn-full"
          disabled={!isCustomerValid}
          onClick={() => setIsModalOpen(true)}
        >
          Agendar Cita
        </button>

        {isCustomerValid && (
          <AppointmentForm
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            appointmentData={appointmentData}
            onAppointmentDataChange={setAppointmentData}
            onSubmit={handleAppointmentSubmit}
            status={appointmentStatus}
          />
        )}
      </div>

      {/* Tarjeta de pago pasando la fecha y estado evaluados */}
      <PaymentCard date={finalDate} status={finalStatus} />
    </aside>
  );
};