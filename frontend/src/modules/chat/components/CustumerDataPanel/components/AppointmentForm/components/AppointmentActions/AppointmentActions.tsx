import React from 'react';
import './AppointmentActions.css';
interface AppointmentActionsProps {
  status: string | null;
  isSaving: boolean;
  onClose: () => void;
}

/**
 * Componente UI para visualizar alertas de estado y botones de envío/cancelación.
 */
export const AppointmentActions: React.FC<AppointmentActionsProps> = ({
  status,
  isSaving,
  onClose,
}) => (
  <>
    {status && (
      <div
        className={`appointment-status ${
          status.toLowerCase().includes('error') ? 'error' : 'success'
        }`}
      >
        {status}
      </div>
    )}

    <div className="appointment-modal-actions">
      <button
        type="button"
        className="btn btn-secondary"
        onClick={onClose}
        disabled={isSaving}
      >
        Cancelar
      </button>

      <button type="submit" className="btn btn-primary" disabled={isSaving}>
        {isSaving ? 'Guardando...' : 'Guardar cita'}
      </button>
    </div>
  </>
);