import { useState } from 'react';
import { fetchNetworkStatus } from './services/networkService';
import { useNetworkSimulation } from './hooks/useNetworkSimulation';
import { NetworkSearch } from './components/NetworkSearch/NetworkSearch';
import { NetworkCards } from './components/NetworkCards/NetworkCards';
import { NetworkChart } from './components/NetworkChart/NetworkChart';
import { NetworkTable } from './components/NetworkTable/NetworkTable';
import { NetworkClientStatus } from './components/NetworkClientStatus/NetworkClientStatus';
import './NetworkView.css';

export function NetworkView() {
  // Estados para guardar los datos de la vista
  const [query, setQuery] = useState('');
  const [cliente, setCliente] = useState('Seleccione un cliente...');
  const [ip, setIp] = useState('');
  const [contractStatus, setContractStatus] = useState<string | null>(null);
  const [listaClientes, setListaClientes] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);

  // Verificar si el servicio de la cuenta está inactivo
  const isInactive = contractStatus === 'CANCELLED' || contractStatus === 'SUSPENDED';

  // Hook que simula la velocidad, ping y la gráfica en tiempo real (si está inactivo pasa ip como vacía para dar 0)
  const datosRed = useNetworkSimulation(isInactive ? '' : ip);

  // Función para buscar clientes al escribir en el input
  async function buscarCliente(e: any) {
    const texto = e.target.value;
    setQuery(texto);

    // Si la caja de búsqueda está vacía, limpiamos todo
    if (texto.trim() === '') {
      setListaClientes([]);
      setCliente('Seleccione un cliente...');
      setIp('');
      setContractStatus(null);
      return;
    }

    // Pedimos los clientes a la API
    const res = await fetchNetworkStatus(texto);
    if (res) {
      setListaClientes(res.matchingClientes || res.matchingClients || []);
    }
  }

  // Función para seleccionar un cliente de la lista desplegable
  function seleccionarCliente(item: any) {
    const status = item.status || 'ACTIVE';
    const isCancelledOrSuspended = status === 'CANCELLED' || status === 'SUSPENDED';

    setCliente(item.fullName);
    setIp(item.ipAddress);
    setContractStatus(status);
    setQuery(item.fullName);
    setListaClientes([]);

    // Creamos el registro correspondiente para la tabla de logs según su estado
    let nuevoLog;
    if (isCancelledOrSuspended) {
      const isCancelled = status === 'CANCELLED';
      nuevoLog = {
        hora: new Date().toLocaleTimeString(),
        tecnico: `INTERFACE_DISABLED on ${item.ipAddress || '0.0.0.0'}`,
        traduccion: isCancelled 
          ? 'Servicio CANCELADO. Conexión de red desactivada.' 
          : 'Servicio SUSPENDIDO por falta de pago.',
        estado: 'WARNING',
      };
    } else {
      nuevoLog = {
        hora: new Date().toLocaleTimeString(),
        tecnico: 'DHCPACK on ' + item.ipAddress,
        traduccion: 'Dispositivo conectado correctamente',
        estado: 'INFO',
      };
    }

    // Agregamos el nuevo log al inicio de la lista
    setLogs([nuevoLog, ...logs]);
  }

  return (
    <div className="contenedor">
      <h2>Operaciones de Red (Simulador)</h2>

      <NetworkClientStatus
        cliente={cliente}
        ip={ip}
        contractStatus={contractStatus}
        isInactive={isInactive}
      />

      <div className="panel-superior">
        <div className="panel-izquierdo">
          {/* Buscador de clientes */}
          <NetworkSearch
            query={query}
            listaClientes={listaClientes}
            onSearch={buscarCliente}
            onSelectCliente={seleccionarCliente}
          />

          {/* Tarjetas de Ancho de banda y Ping (Forzados a 0 si está inactivo) */}
          <NetworkCards 
            speed={isInactive ? 0 : datosRed.speed} 
            ping={isInactive ? 0 : datosRed.ping} 
          />
        </div>

        {/* Componente del Gráfico SVG */}
        <NetworkChart ip={isInactive ? '' : ip} puntos={isInactive ? [0, 0, 0, 0, 0, 0, 0, 0] : datosRed.puntos} />
      </div>

      {/* Tabla con el historial de logs */}
      <NetworkTable logs={logs} />
    </div>
  );
}