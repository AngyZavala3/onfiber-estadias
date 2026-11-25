// src/modules/clients/components/ClientFile/components/ClientFileLogs/ClientFileLogs.tsx
import './ClientFileLogs.css';
interface Props {
  logs: any[];
}

export function ClientFileLogs(props: Props) {
  const logs = props.logs;

  return (
    <div className="seccion-expediente">
      <h4 className="titulo-seccion">HISTORIAL DE LOGS DE RED TRADUCIDOS</h4>
      <table className="tabla-expediente">
        <thead>
          <tr>
            <th>Hora</th>
            <th>Log Técnico (Router)</th>
            <th>Traducción en Lenguaje Claro</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(function (log, index) {
            return (
              <tr key={index}>
                <td>{log.hora}</td>
                <td className="log-tech">{log.tecnico}</td>
                <td>{log.traduccion}</td>
                <td>
                  <span className="pill-estado">{log.estado}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}