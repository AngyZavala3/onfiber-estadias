import React from 'react';

/*
 Propiedades del componente FormField.
 - {string} label - Etiqueta descriptiva del campo de formulario.
 - {string} [type='text'] - Tipo de input HTML ( 'text', 'date', 'number', 'email').
 - {string} value - Valor actual controlado del campo.
 - {string} [placeholder] - Texto de ayuda predeterminado dentro del campo.
 - {string} [min] - Valor mínimo permitido (útil para inputs de tipo fecha o número).
 - {(value: string) => void} onChange - Callback ejecutado al cambiar el valor del campo.
 - {boolean} [isTextarea=false] - Indica si el campo debe renderizarse como un elemento `<textarea>`.
 */
interface FormFieldProps {
  label: string;
  type?: string;
  value: string;
  placeholder?: string;
  min?: string;
  onChange: (value: string) => void;
  isTextarea?: boolean;
}

/*
 Componente atómico de formulario reutilizable.
 Abstrae la lógica de renderizado condicional entre un `<input>` tradicional y un `<textarea>` multilínea manteniendo estilos y comportamiento consistentes.
 */
export const FormField: React.FC<FormFieldProps> = ({
  label,
  type = 'text',
  value,
  placeholder,
  min,
  onChange,
  isTextarea = false,
}) => (
  <div className="panel-section">
    <label className="label">{label}</label>
    {/* Renderizado condicional: Textarea vs. Input nativo */}
    {isTextarea ? (
      <textarea
        className="input textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    ) : (
      <input
        type={type}
        className="input"
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    )}
  </div>
);