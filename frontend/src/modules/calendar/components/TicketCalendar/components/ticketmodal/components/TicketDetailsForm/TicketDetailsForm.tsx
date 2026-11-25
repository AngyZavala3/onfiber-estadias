import React from 'react';
import { type Ticket } from '../../../../types/calendar.types';
import './TicketDetailsForm.css';


interface TicketDetailsFormProps {
  ticket: Ticket;
  customerId: string | number;
  customerName: string;
}

/*
 Subcomponente especializado en renderizar exclusivamente la información de solo lectura
 * relativa al ticket y los datos del cliente.
 */
export const TicketDetailsForm: React.FC<TicketDetailsFormProps> = ({
  ticket,
  customerId,
  customerName,
}) => {
  return (
    <>
      <div className="form-group">
        <label>Título / Servicio:</label>
        <input type="text" value={ticket.title || ''} readOnly />
      </div>

      {/* --- Sección de Datos del Cliente agrupada --- */}
      <div className="customer-section">
        <h3 className="customer-section-title">Datos del Cliente</h3>
        <span className="customer-id-text">ID: {customerId}</span>
        <div className="customer-divider" />
      </div>

      <div className="form-group">
        <label>Cliente:</label>
        <input type="text" value={customerName} readOnly />
      </div>

      <div className="form-group">
        <label>Técnico:</label>
        <input 
          type="text" 
          value={(ticket as any).assignedTech?.name || (ticket as any).technician?.name || 'No asignado'} 
          readOnly 
        />
      </div>

      <div className="form-group">
        <label>Fecha y Hora:</label>
        <input 
          type="text" 
          value={ticket.scheduledDate ? new Date(ticket.scheduledDate).toLocaleString('es-ES', { timeZone: 'UTC' }) : 'Sin fecha'} 
          readOnly 
        />
      </div>

      <div className="form-group">
        <label>Descripción Inicial:</label>
        <input type="text" value={ticket.description || ''} readOnly />
      </div>
    </>
  );
};