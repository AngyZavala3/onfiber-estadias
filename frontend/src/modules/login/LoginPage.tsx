// src/components/login/LoginPage.tsx
import React from 'react';
import { LoginForm } from './components/LoginForm/LoginForm';
import './LoginPage.css';

/*Propiedades del componente `LoginPage`.
 - {() => void} onLoginSuccess - Callback ejecutado tras autenticar exitosamente las credenciales contra el backend.*/
interface LoginPageProps {
  onLoginSuccess: () => void;
}
/*Componente contenedor (Page Level) para la autenticación de usuarios. Gestiona la integración de red con la API NestJS, transformando respuestas HTTP o errores de conexión en mensajes legibles para el formulario subyacente.
 */
export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  /*Procesa la petición de inicio de sesión hacia el servidor REST.
   - {{ username: string; password: string }} credentials - Objeto con el usuario y la contraseña capturados por el formulario.
   - {(msg: string) => void} setError - Función inyectada para desplegar mensajes de error en el UI del formulario.
   */
  const handleLogin = async (
    credentials: { username: string; password: string },
    setError: (msg: string) => void
  ) => {
    try {
      // Petición HTTP POST enviando las credenciales formateadas para el backend
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: credentials.username, 
          pass: credentials.password, // Mapeo de 'password' a 'pass' requerido por la API
        }),
      });

      // Parseo defensivo del JSON por si la respuesta no incluye un body válido
      const data = await response.json().catch(() => null);

      if (response.ok) {
        setError('');
        onLoginSuccess(); // Notifica la autenticación exitosa a la aplicación
      } else {
        // Formateo del mensaje de error (maneja respuestas string o arreglos de validación DTO)
        const errorMsg = Array.isArray(data?.message)
          ? data.message.join(', ')
          : data?.message || 'El usuario o la contraseña son incorrectos.';
        setError(errorMsg);
      }
    } catch (err) {
      // Captura de fallos a nivel de red
      setError('No se pudo conectar con el servidor.');
    }
  };

  return (
    <div className="login-container">
      {/* Tarjeta contenedora con diseño centrado */}
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        <p className="login-subtitle">Ingresa tu usuario y contraseña asignada</p>
        
        {/* Inyección del formulario Smart/Dumb */}
        <LoginForm onSubmit={handleLogin} />
      </div>
    </div>
  );
};