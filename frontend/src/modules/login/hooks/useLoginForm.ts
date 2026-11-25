import { useState } from 'react';

/*Custom Hook especializado en encapsular la lógica de estado, validación y envío para el formulario de autenticación (LoginForm).
 - {(data: { username: string; password: string }, setError: (msg: string) => void) => void} onSubmit - Callback asíncrono para delegar la petición de autenticación al servicio superior.
 - Objeto con el estado de las credenciales, indicadores de validación de contraseña y el manejador del envío del formulario.
 */
export const useLoginForm = (
  onSubmit: (
    data: { username: string; password: string },
    setError: (msg: string) => void
  ) => void
) => {
  // Estados para las credenciales de entrada
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Estado para conmutar la visibilidad de la contraseña en el UI
  const [showPassword, setShowPassword] = useState(false);

  // Estado para capturar y desplegar mensajes de error de validación o servidor
  const [error, setError] = useState('');

  /*Evaluaciones reactivas sobre las reglas de complejidad para la contraseña. Se calculan dinámicamente en cada re-render cuando cambia `password`.
   */
  const validates = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  };

  // Flag booleano que confirma si se cumplen el 100% de los criterios de la contraseña
  const isPasswordValid = Object.values(validates).every(Boolean);

  /* Manejador del evento Submit del formulario. Realiza las validaciones locales previas antes de invocar el callback `onSubmit`.
   - {React.FormEvent} e - Evento de envío del formulario HTML.*/
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validar presencia del campo usuario (sin espacios en blanco)
    if (!username.trim()) {
      setError('Por favor, ingresa tu usuario.');
      return;
    }
    // Validar complejidad de la contraseña
    if (!isPasswordValid) {
      setError('La contraseña debe cumplir con todos los requisitos.');
      return;
    }
    // Limpiar errores previos y enviar credenciales
    setError('');
    onSubmit({ username, password }, setError);
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    error,
    setError, 
    validates,
    isPasswordValid,
    handleSubmit,
  };
};