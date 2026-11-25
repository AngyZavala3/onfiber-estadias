// src/modules/clients/components/ClientFile/ClientFile.tsx
import { useClientFileData } from './hooks/useClientFileData';
import { useNetworkSimulation } from '../../../network/hooks/useNetworkSimulation';
import { ClientFileHeader } from './components/ClientFileHeader/ClientFileHeader';
import { ClientFileDetails } from './components/ClientFileDetails/ClientFileDetails';
import { ClientFileHistory } from './components/ClientFileHistory/ClientFileHistory';
import { ClientFileMetrics } from './components/ClientFileMetrics/ClientFileMetrics';
import { ClientFileLogs } from './components/ClientFileLogs/ClientFileLogs';
import './ClientFile.css';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  client: any;
  paymentsList?: any[];
}

export function ClientFile(props: Props) {
  const isOpen = props.isOpen;
  const client = props.client;
  const paymentsList = props.paymentsList || [];

  // Datos organizados del cliente
  const clientData = useClientFileData(client, paymentsList);

  // Métricas de red en tiempo real basadas en IP
  const ipCliente = client ? client.ipAddress || '' : '';
  const datosRed = useNetworkSimulation(ipCliente);

  // Si está cerrado o no hay cliente, no mostramos nada
  if (!isOpen || !clientData || !client) {
    return null;
  }

  // Registros de ejemplo para la tabla de logs
  const listaLogs = [
    {
      hora: new Date().toLocaleTimeString(),
      tecnico: 'DHCPACK on ' + (ipCliente || 'Sin IP'),
      traduccion: 'Dispositivo conectado correctamente',
      estado: 'INFO',
    },
  ];

  function detenerCierre(e: any) {
    e.stopPropagation();
  }

  return (
    <div className="modal-overlay" onClick={props.onClose}>
      <div className="modal-container" onClick={detenerCierre}>
        <div className="printable-document">
          {/* Encabezado del modal */}
          <ClientFileHeader contract={clientData.contract} onClose={props.onClose} />

          {/* Información del cliente */}
          <ClientFileDetails data={clientData} />

          {/* Historial de pagos */}
          <ClientFileHistory history={clientData.history} />

          {/* Módulo de métricas de red */}
          <ClientFileMetrics speed={datosRed.speed} ping={datosRed.ping} />

          {/* Módulo de logs de red */}
          <ClientFileLogs logs={listaLogs} />

          {/* Pie de página del reporte */}
          <footer className="document-footer">
            <p>Documento generado por el módulo de Clientes - ISP Support Dashboard</p>
          </footer>
        </div>
      </div>
    </div>
  );
}