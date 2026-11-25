interface NetworkClientStatusProps {
  cliente: string;
  ip: string;
  contractStatus: string | null;
  isInactive: boolean;
}

export function NetworkClientStatus({
  cliente,
  ip,
  contractStatus,
  isInactive,
}: NetworkClientStatusProps) {
  return (
    <>
      <div className={`badge-cliente ${isInactive ? 'badge-inactive' : ''}`}>
        👤 Cliente: {cliente} {ip ? '(' + ip + ')' : ''}
        {contractStatus && (
          <span className={`status-tag status-${contractStatus.toLowerCase()}`}>
            [{contractStatus}]
          </span>
        )}
      </div>

      {isInactive && (
        <div className="banner-alerta-inactivo">
          ⚠️ ATENCIÓN: El contrato de este cliente está en estado <strong>{contractStatus}</strong>. No se registra tráfico de red activo.
        </div>
      )}
    </>
  );
}