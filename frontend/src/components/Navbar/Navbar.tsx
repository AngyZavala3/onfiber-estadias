// src/components/Navbar/Navbar.tsx
import React from 'react';
import './Navbar.css';

/* Tipos permitidos para las pestañas de navegación (agregamos 'home') */
export type TabType = 'home' | 'chat' | 'clients' | 'calendar' | 'payments' | 'network';

/* Datos o props que necesita recibir la barra de navegación */
interface NavbarProps {
  activeTab: TabType; // La pestaña que está seleccionada actualmente
  onTabChange: (tab: TabType) => void; // Función para cambiar de pestaña
  onLogout: () => void; // Función para cerrar sesión
}

/* Componente de la Barra de Navegación Principal */
export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, onLogout }) => {
  return (
    <nav className="navbar">
      {/* Título de la aplicación */}
      <div className="brand">ISP Support Dashboard</div>

      {/* Lista de botones de navegación */}
      <div className="nav-links">
        {/* Botón Inicio */}
        <button
          className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => onTabChange('home')}
        >
          Inicio
        </button>

        {/* Botón Chat */}
        <button
          className={`nav-btn ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => onTabChange('chat')}
        >
          Chat
        </button>

        {/* Botón Clientes */}
        <button
          className={`nav-btn ${activeTab === 'clients' ? 'active' : ''}`}
          onClick={() => onTabChange('clients')}
        >
          Clientes
        </button>

        {/* Botón Calendario */}
        <button
          className={`nav-btn ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => onTabChange('calendar')}
        >
          Calendario Técnico
        </button>

        {/* Botón Pagos */}
        <button
          className={`nav-btn ${activeTab === 'payments' ? 'active' : ''}`}
          onClick={() => onTabChange('payments')}
        >
          Historial de Pagos
        </button>

        {/* Botón Red */}
        <button
          className={`nav-btn ${activeTab === 'network' ? 'active' : ''}`}
          onClick={() => onTabChange('network')}
        >
          Red y Logs
        </button>

        {/* Botón para salir */}
        <button className="logout-btn" onClick={onLogout}>
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};