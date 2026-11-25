import React from 'react';
import './Modal.css';
/*
 - {boolean} isOpen - Controla la visibilidad del modal en pantalla.
 - {() => void} onClose - Callback para cerrar el modal al hacer clic en el backdrop o en el botón de cierre.
 - {string} title - Título visible en la cabecera del modal.
 - {React.ReactNode} children - Contenido o elementos hijos que se renderizan en el cuerpo del modal.
 */
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

/*
 Componente Modal/Diálogo superpuesto genérico.
 -Implementa renderizado condicional rápido (retorna `null` si está cerrado) y previene la propagación de clics dentro del contenedor para evitar cierres accidentales.
 */
export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    /* Backdrop u overlay oscuro. Al hacer clic fuera, ejecuta onClose */
    <div className="appointment-modal-overlay" onClick={onClose}>
      {/* Contenedor principal. Detiene e.stopPropagation() para evitar que clics dentro cierren el modal */}
      <div
        className="appointment-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="appointment-modal-header">
          <h3 className="appointment-modal-title">{title}</h3>
          <button
            type="button"
            className="appointment-modal-close-btn"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};