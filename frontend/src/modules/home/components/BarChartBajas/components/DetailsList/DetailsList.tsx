import React from 'react';
import type{ BajaItemDetail } from '../../types';
import './DetailsList.css';

interface DetailsListProps {
  details: BajaItemDetail[];
  value: number;
}

export const DetailsList: React.FC<DetailsListProps> = ({ details, value }) => {
  const hasDetails = details && details.length > 0;

  if (!hasDetails) {
    return (
      <div className="details-empty">
        {value > 0
          ? `${value} baja(s) registrada(s) sin detalle.`
          : 'Sin registros para este mes.'}
      </div>
    );
  }

  return (
    <table className="cancellations-subtable">
      <thead>
        <tr>
          <th>Razón social / Nombre</th>
          <th>Teléfono</th>
          <th>Fecha de baja</th>
        </tr>
      </thead>
      <tbody>
        {details.map((detail, index) => (
          <tr key={detail.id || index}>
            <td>{detail.clientName || 'Cliente sin nombre'}</td>
            <td>{detail.phone || 'Sin teléfono'}</td>
            <td>{detail.date || 'N/A'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};