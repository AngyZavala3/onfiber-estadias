import React from 'react';
import { type Ticket } from '../../types/calendar.types';
import './TechnicianList.css';

interface TechnicianListProps {
  tickets: Ticket[]; /*Lista de tickets desde la cual se extraerán los nombres de los técnicos asignados.*/ 
}

/*
 Componente UI que procesa y muestra la lista única de técnicos de campo
 asignados a los tickets activos.
 */
export const TechnicianList: React.FC<TechnicianListProps> = ({ tickets }) => {
  // Extrae de forma única los nombres completos de los técnicos ignorando los valores vacíos o nulos
  const techs = Array.from(new Set(tickets.map((t) => t.assignedTech?.fullName).filter(Boolean) as string[]));

  return (
    <div className="tech-list">
      {techs.length > 0 ? (
        techs.map((name) => (
          <div key={name} className="tech-item">
            <span className="dot" />
            <span className="tech-name">{name}</span>
          </div>
        ))
      ) : (
        <span className="empty">No hay técnicos asignados</span>
      )}
    </div>
  );
};

export default TechnicianList;