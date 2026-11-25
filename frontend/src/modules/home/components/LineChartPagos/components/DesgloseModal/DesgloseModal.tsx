import { useState } from 'react';
import type { PointData } from '../../types';
import { calculateTotalAmount } from '../../services/pagosService';
import { MonthRow } from '../MonthRow/MonthRow';
import './DesgloseModal.css';

interface DesgloseModalProps {
  data: PointData[];
  initialMonth?: string | null;
  onClose: () => void;
}

export function DesgloseModal(props: DesgloseModalProps) {
  // Ahora guardamos el ÍNDICE (número) de la fila abierta, no el string del mes
  const [indexAbierto, setIndexAbierto] = useState<number | null>(null);
  console.log("Meses completos:", props.data);
console.log("Detalle de Agosto (posicion 7):", props.data?.[7]);
  // Calculamos el total de dinero recaudado
  const total = calculateTotalAmount(props.data || []);

  function clickEnFondo() {
    props.onClose();
  }

  function clickEnTarjeta(evento: React.MouseEvent) {
    evento.stopPropagation();
  }

  return (
    <div className="modal-overlay" onClick={clickEnFondo}>
      <div className="modal-floating-card" onClick={clickEnTarjeta}>
        
        {/* Encabezado del Modal */}
        <div className="modal-header">
          <h3>Desglose General de Recaudación</h3>
          <button className="modal-close-btn" onClick={props.onClose}>
            ✕
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div className="modal-body">
          <div className="modal-total-bar">
            <span>Total Recaudado:</span>
            <strong>${total.toLocaleString('es-MX')} MXN</strong>
          </div>

          <table className="modal-table">
            <thead>
              <tr>
                <th>Mes</th>
                <th>Monto</th>
                <th className="texto-derecha">Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {props.data.map(function (item, index) {
                // Comparamos por ÍNDICE único (0, 1, 2, etc.)
                const estaExpandido = indexAbierto === index;

                function cambiarFila() {
                  if (indexAbierto === index) {
                    setIndexAbierto(null); // Si ya está abierto, lo cierra
                  } else {
                    setIndexAbierto(index); // Abre solo esta fila
                  }
                }

                return (
                  <MonthRow
                    key={index}
                    item={item}
                    totalAmount={total}
                    isExpanded={estaExpandido}
                    onToggle={cambiarFila}
                  />
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default DesgloseModal;