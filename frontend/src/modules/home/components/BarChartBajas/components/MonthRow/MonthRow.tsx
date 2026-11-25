import React from 'react';
import type{ ProcessedBajaItem } from '../../types';
import { DetailsList } from '../DetailsList/DetailsList';
import './MonthRow.css';

interface MonthRowProps {
  item: ProcessedBajaItem;
  totalBajasAnual: number;
  isExpanded: boolean;
  onToggleExpand: (monthLabel: string) => void;
}

export const MonthRow: React.FC<MonthRowProps> = ({
  item,
  totalBajasAnual,
  isExpanded,
  onToggleExpand,
}) => {
  const porcentaje =
    totalBajasAnual > 0 ? ((item.value / totalBajasAnual) * 100).toFixed(1) : '0';

  return (
    <React.Fragment>
      <tr
        className={`row-clickable ${isExpanded ? 'row-expanded' : ''}`}
        onClick={() => onToggleExpand(item.label)}
      >
        <td className="cell-month">
          <span className={`arrow-icon ${isExpanded ? 'arrow-down' : ''}`}>
            ▶
          </span>
          {item.label}
        </td>
        <td className="cell-value">
          {item.value}
        </td>
        <td>
          <span className="percentage-badge">
            {porcentaje === '0.0' || porcentaje === '0' ? '0%' : `${porcentaje}%`}
          </span>
        </td>
      </tr>

      {isExpanded && (
        <tr className="details-subrow">
          <td colSpan={3}>
            <div className="details-container">
              <DetailsList details={item.details} value={item.value} />
            </div>
          </td>
        </tr>
      )}
    </React.Fragment>
  );
};