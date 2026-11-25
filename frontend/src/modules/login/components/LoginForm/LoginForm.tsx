import React from 'react';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { FormInput } from '../FormInput/FormInput';
import { PasswordRules } from '../PasswordRules/PasswordRules';
import { useLoginForm } from '../../hooks/useLoginForm';
import './LoginForm.css';

/*Propiedades del componente `LoginForm`.
 -data: { username: string; password: string }, setError: (msg: string) => void) => void} onSubmit - Callback asíncrono para procesar las credenciales del usuario y capturar errores de autenticación.
 */
interface LoginFormProps {
  onSubmit: (
    data: { username: string; password: string },
    setError: (msg: string) => void
  ) => void;
}

/*Componente de formulario de inicio de sesión (Smart Component). Delega la gestión de estados y validación de contraseña al custom hook `useLoginForm`, reutilizando los componentes atómicos `FormInput` y `PasswordRules` para la UI.
 */
export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
  // Extracción de estado, validaciones y manejadores desde la fachada lógica
  const {
    username,
    setUsername,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    error,
    validates,
    isPasswordValid,
    handleSubmit,
  } = useLoginForm(onSubmit);

  return (
    <form onSubmit={handleSubmit} className="login-form">
      {/* Banner de error para fallos de red o credenciales inválidas */}
      {error && <div className="error-banner">{error}</div>}

      {/* Campo para el Nombre de Usuario */}
      <FormInput
        id="username"
        label="Usuario"
        type="text"
        placeholder="Ej. juan.perez"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        icon={<User size={18} />}
      />

      {/* Campo para la Contraseña con visibilidad conmutable */}
      <FormInput
        id="password"
        label="Contraseña"
        type={showPassword ? 'text' : 'password'}
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        icon={<Lock size={18} />}
        rightAction={
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
      />

      {/* Indicadores en tiempo real sobre las reglas de complejidad de la contraseña*/}
      {password && <PasswordRules validates={validates} />}

      {/* Botón de envío habilitado solo si las validaciones mínimas son satisfactorias */}
      <button type="submit" className="login-btn" disabled={!username || !isPasswordValid}>
        Ingresar
      </button>
    </form>
  );
};