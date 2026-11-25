// src/modules/clients/components/EditClientModal/EditClientModal.tsx
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { ActiveClient } from '../../types/client.types';
import type { UpdateClientPayload } from '../../types/client-payloads';
import { EditClientFormGeneral } from './components/EditClientFormGeneral/EditClientFormGeneral';
import { EditClientFormPlan } from './components/EditClientFormPlan/EditClientFormPlan';
import './EditClientModal.css';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  client: ActiveClient | null;
  onSave: (updatedClient: UpdateClientPayload) => void;
}

export function EditClientModal({ isOpen, onClose, client, onSave }: Props) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [plan, setPlan] = useState('');
  const [status, setStatus] = useState('ACTIVO');
  const [ipAddress, setIpAddress] = useState('');
  const [cutoffDay, setCutoffDay] = useState('Día 5');

  // Carga los datos del cliente cada vez que cambia la selección.
  useEffect(() => {
    if (!client) return;

    setFullName(client.fullName);
    setPhone(client.phoneNumber);
    setAddress(client.installationAddress);
    setPlan(client.plan.name);
    setStatus(client.status);
    setIpAddress(client.ipAddress);
    setCutoffDay(String(client.billingCutoffDay));
  }, [client]);

  if (!isOpen || !client) {
    return null;
  }

  const selectedClient = client;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // El día elegido se usa como día de pago y como día de corte.
    const cutoffDayNumber = parseInt(cutoffDay.replace(/\D/g, ''), 10) || 5;
    const updatedClient: UpdateClientPayload = {
      id: selectedClient.id,
      customerId: selectedClient.id,
      fullName,
      phone,
      address,
      internetPlan: plan,
      status: status.toUpperCase(),
      ipAddress: ipAddress === 'Sin IP' ? '' : ipAddress,
      cutoffDay: cutoffDayNumber,
    };

    onSave(updatedClient);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container-edit" onClick={(event) => event.stopPropagation()}>
        {/* Encabezado */}
        <div className="modal-header-edit">
          <h3>Editar Cliente - {selectedClient.contractNumber || 'CTR'}</h3>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        {/* Formulario modularizado */}
        <form onSubmit={handleSubmit} className="form-editar">
          <EditClientFormGeneral
            fullName={fullName}
            phone={phone}
            address={address}
            onChangeName={setFullName}
            onChangePhone={setPhone}
            onChangeAddress={setAddress}
          />

          <EditClientFormPlan
            plan={plan}
            status={status}
            ipAddress={ipAddress}
            cutoffDay={cutoffDay}
            onChangePlan={setPlan}
            onChangeStatus={setStatus}
            onChangeIp={setIpAddress}
            onChangeCutoff={setCutoffDay}
          />

          {/* Botones de acción */}
          <div className="modal-acciones-edit">
            <button type="button" className="btn-cancelar" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}