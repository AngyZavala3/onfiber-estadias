import type { PointData } from '../../types';
import { PaymentsTable } from '../PaymentsTable/PaymentsTable';
import './MonthRow.css'; // Importación del CSS

interface MonthRowProps {
  item: PointData;
  totalAmount: number;
  isExpanded: boolean;
  onToggle: () => void;
}

export function MonthRow(props: MonthRowProps) {
  const nombreMes =
    props.item.month ||
    (props.item as any).label ||
    (props.item as any).mes ||
    'Sin nombre';

  const itemCualquiera = props.item as any;
  const listaDetalles =
    props.item.details ||
    itemCualquiera.detalles ||
    itemCualquiera.pagos ||
    itemCualquiera.pagoDetails ||
    itemCualquiera.items ||
    itemCualquiera.customers ||
    [];

  let porcentaje = 0;
  if (props.totalAmount > 0 && props.item.value) {
    porcentaje = Number(((props.item.value / props.totalAmount) * 100).toFixed(1));
  }

  return (
    <tr className={`month-row ${props.isExpanded ? 'is-expanded' : ''}`}>
      <td colSpan={3} className="month-row-cell">
        {/* Cabecera interactiva con GRID para alinear las 3 columnas */}
        <div 
          onClick={props.onToggle} 
          className="month-row-header"
        >
          <div className="month-row-name">
            <span className={`toggle-icon ${props.isExpanded ? 'active' : ''}`}>
              {props.isExpanded ? '▲' : '▶'}
            </span>
            <span className="month-label">{nombreMes}</span>
          </div>

          <div className="month-row-value">
            ${props.item.value ? props.item.value.toLocaleString('es-MX') : 0} MXN
          </div>

          <div className="month-row-percentage">
            <span className="percent-badge">{porcentaje}%</span>
          </div>
        </div>

        {/* Acordeón desplegable de detalles */}
        {props.isExpanded && (
          <div className="month-row-details">
            {listaDetalles && listaDetalles.length > 0 ? (
              <PaymentsTable details={listaDetalles} />
            ) : (
              <div className="empty-details">
                <p>No hay detalles registrados en este mes.</p>
              </div>
            )}
          </div>
        )}
      </td>
    </tr>
  );
}

export default MonthRow;