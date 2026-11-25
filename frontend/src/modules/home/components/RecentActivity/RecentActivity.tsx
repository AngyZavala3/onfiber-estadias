// src/modules/home/components/RecentActivity/RecentActivity.tsx
import { useRecentActivity } from './hooks/useRecentActivity';
import './RecentActivity.css';

// Componente para listar la actividad reciente leída desde la base de datos
export function RecentActivity() {
  const { actividades, loading } = useRecentActivity();

  return (
    <div className="recent-activity-card">
      {/* Encabezado del panel */}
      <div className="activity-header">
        <span>ACTIVIDAD RECIENTE DEL SISTEMA</span>
      </div>

      {/* Contenido dinámico según el estado de la carga */}
      {loading ? (
        <div className="activity-state-message">
          Cargando eventos de la base de datos...
        </div>
      ) : actividades.length === 0 ? (
        <div className="activity-state-message">
          No hay actividad reciente registrada.
        </div>
      ) : (
        <ul className="activity-list">
          {actividades.map(function (act) {
            return (
              <li key={act.id} className="activity-item">
                <span className={`activity-bullet type-${act.tipo}`}>●</span>
                <div className="activity-details">
                  <span className="activity-text">{act.texto}</span>
                  <small className="activity-time">{act.fecha}</small>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default RecentActivity;