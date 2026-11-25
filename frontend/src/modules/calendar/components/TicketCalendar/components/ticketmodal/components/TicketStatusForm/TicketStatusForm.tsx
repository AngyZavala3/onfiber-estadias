// TicketStatusForm.tsx
import React from 'react';
import './TicketStatusForm.css';

interface TicketStatusFormProps {
  selectedStatus: string;
  onChangeStatus: (status: string) => void;
  notes: string;
  onChangeNotes: (notes: string) => void;
}

/**
 * Formulario interactivo para cambiar el estado del ticket y agregar observaciones.
 */
export const TicketStatusForm: React.FC<TicketStatusFormProps> = ({
  selectedStatus,
  onChangeStatus,
  notes,
  onChangeNotes,
}) => {
  return (
    <>
      <div className="form-group">
        <label>Estado:</label>
        <select
          className="status-select"
          value={selectedStatus}
          onChange={(e) => onChangeStatus(e.target.value)}
        >
          <option value="PENDING">Pendiente</option>
          <option value="DONE">Completado</option>
          <option value="CANCELLED">Cancelado</option>
        </select>
      </div>

      <div className="form-group">
        <label>Notas de Cierre / Observaciones:</label>
        <textarea
          placeholder="Escribe un reporte o motivo de cambio..."
          value={notes}
          onChange={(e) => onChangeNotes(e.target.value)}
          rows={2}
        />
      </div>
    </>
  );
};