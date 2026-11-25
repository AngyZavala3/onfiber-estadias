import React from 'react';
import { type Ticket } from '../../types/calendar.types';
import { TicketDetailsForm } from './components/TicketDetailsForm/TicketDetailsForm';
import { TicketStatusForm } from './components/TicketStatusForm/TicketStatusForm';
import { useTicketModalForm } from './hooks/useTicketModalForm';
import './TicketModal.css';

interface TicketModalProps {
  ticket: Ticket | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (ticketId: string | number, status: string, notes: string) => Promise<void>;
}

/*
 Modal principal modularizado que coordina la visualización y edición del ticket.
 */
export const TicketModal: React.FC<TicketModalProps> = ({
  ticket,
  isOpen,
  onClose,
  onUpdateStatus,
}) => {
  // Lógica extraída al Custom Hook
  const {
    selectedStatus,
    setSelectedStatus,
    notes,
    setNotes,
    isSubmitting,
    handleSave,
  } = useTicketModalForm(ticket, onUpdateStatus, onClose);

  if (!isOpen || !ticket) return null;

  // Extracción defensiva de datos del cliente
  const rawId =
    (ticket.customer as any)?.id ||
    (ticket as any).customerId ||
    (ticket as any).clientId;

  const customerId = rawId ? Number(rawId) + 1000 : 'Sin ID';

  const customerName =
    ticket.customer?.fullName ||
    (ticket as any).clientName ||
    'Cliente desconocido';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Detalle de la Cita</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          {/* Submódulo de Lectura */}
          <TicketDetailsForm
            ticket={ticket}
            customerId={customerId}
            customerName={customerName}
          />

          {/* Submódulo Editable */}
          <TicketStatusForm
            selectedStatus={selectedStatus}
            onChangeStatus={setSelectedStatus}
            notes={notes}
            onChangeNotes={setNotes}
          />
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose} disabled={isSubmitting}>
            Cerrar
          </button>
          <button className="btn-primary" onClick={handleSave} disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </div>
    </div>
  );
};