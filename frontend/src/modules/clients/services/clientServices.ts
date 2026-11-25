import { createClient, updateClient } from './mutations/client-mutations';
import { getClientById, getClients } from './queries/client-queries';

export type { CreateClientPayload, UpdateClientPayload } from '../types/client-payloads';

export const clientService = {
  getClients,
  getClientById,
  createClient,
  updateClient,
};