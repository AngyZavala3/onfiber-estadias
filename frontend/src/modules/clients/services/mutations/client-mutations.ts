import type { ActiveClient } from '../../types/client.types';
import type { CreateClientPayload, UpdateClientPayload } from '../../types/client-payloads';
import { mapContractToActiveClient } from '../components/client.mappers';
import { CLIENTS_ENDPOINT } from '../client-api.config';

export async function createClient(newClientData: CreateClientPayload): Promise<ActiveClient> {
  const response = await fetch(CLIENTS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newClientData),
  });

  if (!response.ok) throw new Error('Error al registrar el nuevo cliente');

  const createdContract = await response.json();
  return mapContractToActiveClient(createdContract);
}

export async function updateClient(
  id: string | number,
  updatedData: UpdateClientPayload,
): Promise<ActiveClient> {
  const cleanId = String(id).trim();
  const request = (method: 'PATCH' | 'PUT') => fetch(`${CLIENTS_ENDPOINT}/${cleanId}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedData),
  });

  // Algunos controladores usan PUT en lugar de PATCH.
  let response = await request('PATCH');
  if (response.status === 404 || response.status === 405) {
    response = await request('PUT');
  }

  if (!response.ok) {
    throw new Error(`Error al actualizar el cliente en la base de datos (Status: ${response.status})`);
  }

  const updatedContract = await response.json();
  return mapContractToActiveClient(updatedContract);
}
