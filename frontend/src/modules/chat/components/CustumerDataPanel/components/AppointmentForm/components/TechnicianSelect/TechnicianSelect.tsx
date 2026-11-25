import React from 'react';
import { type Technician } from '../../hooks/useTechnicians';
import './TechnicianSelect.css';

/*
 - {string} value - ID del técnico actualmente seleccionado.
 - {Technician[]} technicians - Lista de técnicos disponibles.
 - {boolean} loading - Estado de carga de la lista de técnicos.
 - {boolean} [disabled=false] - Indica si el campo está deshabilitado durante el guardado.
 - {(technicianId: string) => void} onChange - Callback ejecutado al seleccionar un técnico.
 */
interface TechnicianSelectProps {
  value: string;
  technicians: Technician[];
  loading: boolean;
  disabled?: boolean;
  onChange: (technicianId: string) => void;
}

/*
 Dropdown de selección de técnicos con estado de carga integrado y desacoplado a su propia hoja de estilos dedicada.
 */
export const TechnicianSelect: React.FC<TechnicianSelectProps> = ({
  value,
  technicians,
  loading,
  disabled = false,
  onChange,
}) => (
  <div className="technician-select-container">
    {/* Etiqueta del campo de selección */}
    <label className="technician-select-label">Técnico</label>

    <select
      className="technician-select-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={loading || disabled}
    >
      {/* Opción por defecto según estado de carga */}
      <option value="">
        {loading ? 'Cargando técnicos...' : 'Selecciona un técnico...'}
      </option>

      {/* Lista mapeada de opciones de técnicos */}
      {technicians.map((tech) => (
        <option key={tech.id} value={tech.id}>
          {tech.fullName || tech.name || `Técnico #${tech.id}`}
        </option>
      ))}
    </select>
  </div>
);