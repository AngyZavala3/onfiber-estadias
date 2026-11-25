import './QuickActions.css';

interface QuickActionsProps {
  onGoToClients: () => void;
  onGoToPayments: () => void;
}

export function QuickActions({ onGoToClients, onGoToPayments }: QuickActionsProps) {
  return (
    <div className="quick-actions-container">
      <h3>Acciones Rápidas</h3>
      <div className="quick-actions-grid">
        <button className="btn-quick-action" onClick={onGoToClients}>
          + Registrar Nuevo Cliente
        </button>
        <button className="btn-quick-action secondary" onClick={onGoToPayments}>
          Ver Historial de Pagos
        </button>
      </div>
    </div>
  );
}