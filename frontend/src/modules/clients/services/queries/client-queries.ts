import type { ActiveClient } from '../../types/client.types';
import { mapContractToActiveClient } from '../components/client.mappers';
import { CLIENTS_ENDPOINT } from '../client-api.config';

export async function getClients(): Promise<ActiveClient[]> {
  try {
    const response = await fetch(CLIENTS_ENDPOINT);
    if (!response.ok) throw new Error('Error al conectar con el servidor');

    const contractsFromDb = await response.json();
    return contractsFromDb.map(mapContractToActiveClient);
  } catch (error) {
    console.error('Error al obtener clientes desde la base de datos:', error);
    return [];
  }
}

export async function getClientById(id: string): Promise<ActiveClient | undefined> {
  try {
    const response = await fetch(`${CLIENTS_ENDPOINT}/${id}`);
    if (!response.ok) return undefined;

    const contract = await response.json();
    return mapContractToActiveClient(contract);
  } catch (error) {
    console.error(`Error al obtener el cliente con ID ${id}:`, error);
    return undefined;
  }
}
