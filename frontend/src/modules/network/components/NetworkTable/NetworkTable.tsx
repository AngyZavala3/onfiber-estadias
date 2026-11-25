import './NetworkTable.css';

interface LogItem {
  hora: string;
  tecnico: string;
  traduccion: string;
  estado: string;
}

interface Props {
  logs: LogItem[];
}

export function NetworkTable(props: Props) {
  const logs = props.logs;

  return (
    <div className="tabla-box">
      <h3>Historial de Logs Traducidos</h3>

      <table>
        <thead>
          <tr>
            <th>Hora</th>
            <th>Log Técnico (Router)</th>
            <th>Traducción en Lenguaje Claro</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {logs.length === 0 && (
            <tr>
              <td colSpan={4} className="vacio">
                Escriba un nombre para consultar...
              </td>
            </tr>
          )}

          {logs.length > 0 &&
            logs.map(function (log, index) {
              return (
                <tr key={index}>
                  <td>{log.hora}</td>
                  <td className="log-tech">{log.tecnico}</td>
                  <td>{log.traduccion}</td>
                  <td>
                    <span className="pill">{log.estado}</span>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}