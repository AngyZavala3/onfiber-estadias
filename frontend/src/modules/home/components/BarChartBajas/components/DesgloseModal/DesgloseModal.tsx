import React, { useState } from 'react';
import type{ ProcessedBajaItem } from '../../types';
import { MonthRow } from '../MonthRow/MonthRow';
import './DesgloseModal.css';

interface DesgloseModalProps {
  chartData: ProcessedBajaItem[];
  totalBajasAnual: number;
  onClose: () => void;
}

export const DesgloseModal: React.FC<DesgloseModalProps> = ({
  chartData,
  totalBajasAnual,
  onClose,
}) => {
  const [expandedMonth, setExpandedMonth] = useState<string | null>(null);

  const toggleExpand = (monthLabel: string) => {
    setExpandedMonth((prev) => (prev === monthLabel ? null : monthLabel));
  };

  return (
    <div className="barchart-bajas-modal-overlay" onClick={onClose}>
      <div className="barchart-bajas-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="barchart-bajas-modal-header">
          <h3>Desglose de Cancelaciones / Bajas</h3>
          <button className="barchart-bajas-modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="barchart-bajas-modal-body">
          <div className="barchart-bajas-total-card">
            <span>Total de bajas en el período:</span>
            <strong>{totalBajasAnual} cancelaciones</strong>
          </div>

          <table className="barchart-bajas-table">
            <thead>
              <tr>
                <th>Mes</th>
                <th>Total Bajas</th>
                <th>Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((item) => (
                <MonthRow
                  key={item.label}
                  item={item}
                  totalBajasAnual={totalBajasAnual}
                  isExpanded={expandedMonth === item.label}
                  onToggleExpand={toggleExpand}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};