import React from 'react';
import type { ActiveClient } from '../../types/client.types';
import './ClientTable.css';

interface ClientTableProps {
  clients: ActiveClient[];
  onViewFile?: (client: ActiveClient) => void;
  onEditClient?: (client: ActiveClient) => void;
}

export const ClientTable: React.FC<ClientTableProps> = ({ clients, onViewFile, onEditClient }) => {
  return (
    <div className="client-table-wrapper">
      <table className="client-table">
        <thead>
          <tr>
            <th>Contrato</th>
            <th>Cliente / Razón Social</th>
            <th>Plan de Internet</th>
            <th>IP Asignada</th>
            <th>Estado</th>
            <th>Corte</th>
            <th>Acciones</th>
          </tr>
        </thead>

        {/* Cuerpo de la Tabla */}
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              {/* Número de Contrato */}
              <td><strong>{client.contractNumber}</strong></td>

              {/* Nombre e Identificador */}
              <td>
                <div className="client-table-name">
                  {(client as any).customer?.fullName || client.fullName}
                </div>
                <br />
                <small className="client-table-doc">
                  ID: {(client as any).customer?.id || (client as any).customerId || client.id}
                </small>
              </td>

              <td>{client.plan.name} ({client.plan.speedMbps} Mbps)</td>

              <td><code>{client.ipAddress}</code></td>

              {/* Badge de Estado del Servicio */}
              <td>
                <span className={`status-badge status-${client.status}`}>
                  {client.status === 'active' && 'Activo'}
                  {client.status === 'suspended' && 'Suspendido'}
                  {client.status === 'pending_installation' && 'Instalación'}
                  {client.status === 'cancelled' && 'Cancelado'}
                </span>
              </td>

              {/* Día de Corte de Facturación */}
              <td>Día {client.billingCutoffDay}</td>

              <td>
                <div className="acciones-contenedor">
                  <button 
                    className="btn-view-client"
                    onClick={() => onViewFile && onViewFile(client)}
                  >
                    Ver Expediente
                  </button>

                  <button 
                    className="btn-edit-client"
                    onClick={() => onEditClient && onEditClient(client)}
                  >
                    Editar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};