import React from 'react';
import { HOURS_OPTIONS, MINUTES_OPTIONS } from '../../constants/appointment.constants';
import './TimeSelector.css';

/*
 - {string} timeValue - Cadena de texto con la hora actual en formato 'HH:mm'.
 - {(newHour: string, newMinute: string) => void} onChange - Callback ejecutado al cambiar hora o minutos.
 - {boolean} [disabled=false] - Indica si los selectores están deshabilitados.
 */
interface TimeSelectorProps {
  timeValue: string;
  onChange: (newHour: string, newMinute: string) => void;
  disabled?: boolean;
}

/*
 Componente UI para seleccionar hora y minutos dentro del rango permitido (08:00 - 16:55).
 */
export const TimeSelector: React.FC<TimeSelectorProps> = ({
  timeValue,
  onChange,
  disabled = false,
}) => {
  const [rawHour = '08', rawMinute = '00'] = (timeValue || '08:00').split(':');

  // Limpia cualquier texto extra (AM/PM) y asegura padding de dos dígitos
  const cleanHour = rawHour.replace(/\D/g, '').padStart(2, '0');
  const cleanMinute = rawMinute.replace(/\D/g, '').padStart(2, '0');

  const validHour = HOURS_OPTIONS.some((h) => h.value === cleanHour)
    ? cleanHour
    : HOURS_OPTIONS[0]?.value || '08';

  const validMinute = MINUTES_OPTIONS.includes(cleanMinute)
    ? cleanMinute
    : MINUTES_OPTIONS[0] || '00';

  return (
    <div className="time-selector-container">
      <label className="time-selector-label">Hora</label>

      {/* Group contenedor de los dos selectores */}
      <div className="time-selector-inputs">
        {/* Selector de Horas */}
        <select
          className="time-selector-select"
          value={validHour}
          onChange={(e) => onChange(e.target.value, validMinute)}
          disabled={disabled}
        >
          {HOURS_OPTIONS.map((h) => (
            <option key={h.value} value={h.value}>
              {h.label}
            </option>
          ))}
        </select>

        {/* Selector de Minutos */}
        <select
          className="time-selector-select"
          value={validMinute}
          onChange={(e) => onChange(validHour, e.target.value)}
          disabled={disabled}
        >
          {MINUTES_OPTIONS.map((m) => (
            <option key={m} value={m}>
              :{m} min
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};