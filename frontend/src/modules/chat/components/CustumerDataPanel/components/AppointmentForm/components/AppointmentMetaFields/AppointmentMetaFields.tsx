import React from 'react';
import { FormField } from '../formfield/FormField';

interface AppointmentMetaFieldsProps {
  duration: string;
  cost: string;
  disabled?: boolean;
  onChange: (field: 'duration' | 'cost', value: string) => void;
}

/**
 * Sub-componente UI para capturar el tiempo estimado y el costo de la visita.
 */
export const AppointmentMetaFields: React.FC<AppointmentMetaFieldsProps> = ({
  duration,
  cost,
  onChange,
}) => (
  <div className="panel-section flex gap-md">
    <div className="flex-1">
      <FormField
        label="Tiempo estimado"
        value={duration}
        placeholder="Ej. 1h 30m"
        onChange={(val) => onChange('duration', val)}
      />
    </div>
    <div className="flex-1">
      <FormField
        label="Costo"
        type="number"
        min="0"
        value={cost}
        placeholder="MXN"
        onChange={(val) => onChange('cost', val)}
      />
    </div>
  </div>
);