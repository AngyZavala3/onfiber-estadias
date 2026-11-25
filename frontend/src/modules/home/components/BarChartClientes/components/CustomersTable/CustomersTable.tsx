import React from 'react';
import type{ CustomerDetail } from '../../types';
import './CustomersTable.css';

interface CustomersTableProps {
  customers: CustomerDetail[];
  monthLabel: string;
}

export const CustomersTable: React.FC<CustomersTableProps> = ({ customers, monthLabel }) => {
  if (!customers || customers.length === 0) {
    return (
      <div className="no-customers-msg">
        No hay registros detallados disponibles para {monthLabel}.
      </div>
    );
  }

  return (
    <table className="customers-subtable">
      <thead>
        <tr>
          <th>Razón Social / Nombre</th>
          <th>Teléfono</th>
          <th>Fecha Registro</th>
        </tr>
      </thead>
      <tbody>
        {customers.map((cli, idx) => {
          const nombreCli = cli.fullName || cli.razonSocial || cli.nombre || 'Cliente sin nombre';
          const fechaRaw = cli.createdAt || cli.created_at;

          return (
            <tr key={cli.id || idx}>
              <td>{nombreCli}</td>
              <td>{cli.phone || 'Sin teléfono'}</td>
              <td>
                {fechaRaw
                  ? new Date(fechaRaw).toLocaleDateString('es-MX', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })
                  : 'N/A'}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};