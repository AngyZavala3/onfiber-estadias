import React from 'react';
import type{ ProcessedChartItem } from '../../types';
import { CustomersTable } from '../CustomersTable/CustomersTable';
import './MonthRow.css';

interface MonthRowProps {
  item: ProcessedChartItem;
  totalClientesAnual: number;
  isExpanded: boolean;
  onToggleExpand: (label: string) => void;
}

export const MonthRow: React.FC<MonthRowProps> = ({
  item,
  totalClientesAnual,
  isExpanded,
  onToggleExpand,
}) => {
  const porcentaje =
    totalClientesAnual > 0 ? ((item.value / totalClientesAnual) * 100).toFixed(1) : '0.0';

  return (
    <React.Fragment>
      <tr
        className={`desglose-row ${isExpanded ? 'is-expanded' : ''}`}
        onClick={() => onToggleExpand(item.label)}
      >
        <td className="cell-mes-name">
          <span className="expand-icon">{isExpanded ? '▲' : '▶'}</span>
          <strong>{item.label}</strong>
        </td>
        <td>
          <span className="count-badge">{item.value}</span>
        </td>
        <td>
          <span className="percent-tag">{porcentaje}%</span>
        </td>
      </tr>

      {isExpanded && (
        <tr className="desglose-detail-row">
          <td colSpan={3}>
            <div className="customers-list-container">
              <CustomersTable customers={item.customers} monthLabel={item.label} />
            </div>
          </td>
        </tr>
      )}
    </React.Fragment>
  );
};