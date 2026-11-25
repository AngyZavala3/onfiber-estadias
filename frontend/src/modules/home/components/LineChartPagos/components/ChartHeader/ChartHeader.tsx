import './ChartHeader.css';

interface ChartHeaderProps {
  onOpenModal: () => void;
}

export function ChartHeader({ onOpenModal }: ChartHeaderProps) {
  return (
    <div className="chart-header">
      <span>MONTO DE PAGOS RECAUDADOS ($ MXN)</span>
      <button type="button" className="details-toggle-btn" onClick={onOpenModal}>
        Ver Desglose 
      </button>
    </div>
  );
}