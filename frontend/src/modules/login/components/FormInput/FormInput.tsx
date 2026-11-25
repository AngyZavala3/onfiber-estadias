import React, { type ReactNode } from 'react';
import './FormInput.css';

/*Propiedades del componente `FormInput`.
 - {(e: React.ChangeEvent<HTMLInputElement>) => void} onChange - Callback ejecutado al cambiar el valor del campo.
 - {ReactNode} [rightAction] - Elemento reactivo opcional situado en el extremo derecho (ej: botón para mostrar/ocultar contraseña).
 */
interface FormInputProps {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon: ReactNode;
  rightAction?: ReactNode;
}

/*Componente atómico de entrada de texto para formularios. Ofrece un diseño accesible con etiqueta integrada, ícono decorativo/descriptivo a la izquierda y un slot flexible a la derecha para acciones secundarias.
 */
export const FormInput: React.FC<FormInputProps> = ({
  id,
  label,
  type,
  placeholder,
  value,
  onChange,
  icon,
  rightAction,
}) => {
  return (
    <div className="input-group">
      {/* Etiqueta del Campo */}
      <label htmlFor={id}>{label}</label>

      {/* Contenedor del Input con Slots para Íconos/Acciones */}
      <div className="input-wrapper">
        {/* Ícono Izquierdo Decorativo */}
        <span className="input-icon">{icon}</span>

        {/* Campo de Entrada de Datos */}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />

        {/* Slot Opcional para Acciones a la Derecha */}
        {rightAction}
      </div>
    </div>
  );
};