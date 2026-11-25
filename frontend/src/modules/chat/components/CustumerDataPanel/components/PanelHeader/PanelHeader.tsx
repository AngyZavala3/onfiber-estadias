import React from 'react';

interface PanelHeaderProps {
  customerId: string | number;
  customerNumber?: string | number;
}

/**
 * Cabecera superior del panel con formateo dinámico del ID del cliente.
 */
export const PanelHeader: React.FC<PanelHeaderProps> = ({ customerId, customerNumber }) => {
  const displayId = customerNumber ?? (typeof customerId === 'string' ? customerId.slice(0, 8) : customerId);

  return (
    <div className="panel-header">
      <h3>Datos del Cliente</h3>
      <span className="client-id">ID: {displayId}</span>
    </div>
  );
};