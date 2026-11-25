import React from 'react';
import './PasswordRules.css';

/*Propiedades del componente `PasswordRules`.
 - {Object} validates: Objeto con el estado de cumplimiento de cada regla de seguridad.
 - {boolean} validates.length: Indica si cumple con el mínimo de caracteres requeridos.
 - {boolean} validates.uppercase: Indica si contiene al menos una letra mayúscula.
 - {boolean} validates.number: Indica si contiene al menos un dígito numérico.
 - {boolean} validates.specialChar: Indica si incluye al menos un carácter especial (!@#$%...).
 */
interface PasswordRulesProps {
  validates: {
    length: boolean;
    uppercase: boolean;
    number: boolean;
    specialChar: boolean;
  };
}
/*Componente atómico de presentación (Dumb Component). Renderiza un listado visual con los criterios de complejidad de la contraseña, aplicando clases CSS dinámicas según el estado reactivo del objeto `validates`.
 */
export const PasswordRules: React.FC<PasswordRulesProps> = ({ validates }) => {
  return (
    <ul className="password-rules">
      {/* Regla: Longitud mínima */}
      <li className={validates.length ? 'valid' : ''}>
        Mínimo 8 caracteres
      </li>

      {/* Regla: Presencia de mayúscula */}
      <li className={validates.uppercase ? 'valid' : ''}>
        Una letra mayúscula
      </li>

      {/* Regla: Presencia de número */}
      <li className={validates.number ? 'valid' : ''}>
        Al menos un número
      </li>

      {/* Regla: Presencia de carácter especial */}
      <li className={validates.specialChar ? 'valid' : ''}>
        Un carácter especial (!@#$%...)
      </li>
    </ul>
  );
};