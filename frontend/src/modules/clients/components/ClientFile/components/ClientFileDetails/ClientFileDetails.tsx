import React from 'react';
import './ClientFileDetails.css';

interface ClientFileDetailsProps {
  data: {
    name: string;
    id: string;
    phone: string;
    email: string;
    address: string;
    plan: string;
    ip: string;
    cutoff: string;
    status: string;
  };
}

export const ClientFileDetails: React.FC<ClientFileDetailsProps> = ({ data }) => {
  return (
    <div className="client-details-wrapper">
      {/* Información del Cliente */}
      <section className="info-card">
        <h3 className="section-title">Información del Cliente</h3>
        <div className="info-row"><span>Cliente:</span><strong>{data.name}</strong></div>
        <div className="info-row"><span>ID Registro:</span><strong>#{data.id}</strong></div>
        <div className="info-row"><span>Teléfono:</span><strong>{data.phone}</strong></div>
        <div className="info-row"><span>Email:</span><strong>{data.email}</strong></div>
        <div className="info-row"><span>Domicilio:</span><strong>{data.address}</strong></div>
      </section>

      {/* Detalles de Conexión */}
      <section className="info-card">
        <h3 className="section-title">Detalles de Conexión</h3>
        <div className="info-row"><span>Plan:</span><strong>{data.plan}</strong></div>
        <div className="info-row"><span>IP Asignada:</span><code className="ip-badge">{data.ip}</code></div>
        <div className="info-row"><span>Día de Corte:</span><strong>Día {data.cutoff}</strong></div>
        <div className="info-row">
          <span>Estado Actual:</span>
          <span className={`status-tag ${data.status.toLowerCase()}`}>{data.status}</span>
        </div>
      </section>
    </div>
  );
};