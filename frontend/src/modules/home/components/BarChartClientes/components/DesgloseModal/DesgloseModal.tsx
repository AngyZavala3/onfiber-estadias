import React, { useState } from 'react';
import type{ ProcessedChartItem } from '../../types';
import { MonthRow } from '../MonthRow/MonthRow';
import './DesgloseModal.css';

interface DesgloseModalProps {
  chartData: ProcessedChartItem[];
  totalClientesAnual: number;
  onClose: () => void;
}

export const DesgloseModal: React.FC<DesgloseModalProps> = ({
  chartData,
  totalClientesAnual,
  onClose,
}) => {
  const [expandedMonth, setExpandedMonth] = useState<string | null>(null);

  const toggleExpandMonth = (label: string) => {
    setExpandedMonth((prev) => (prev === label ? null : label));
  };

  return (
    <div className="barchart-modal-overlay" onClick={onClose}>
      <div className="barchart-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="barchart-modal-header">
          <h3 className="barchart-modal-title">Desglose General de Clientes</h3>
          <button className="barchart-modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="barchart-modal-body">
          <div className="barchart-total-card">
            <span className="barchart-total-label">Total en el período:</span>
            <span className="barchart-total-value">{totalClientesAnual} registros</span>
          </div>

          <table className="barchart-desglose-table">
            <thead>
              <tr>
                <th>Mes</th>
                <th>Nuevos Registros</th>
                <th>Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((item) => (
                <MonthRow
                  key={item.label}
                  item={item}
                  totalClientesAnual={totalClientesAnual}
                  isExpanded={expandedMonth === item.label}
                  onToggleExpand={toggleExpandMonth}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};