const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '');

export const CLIENTS_ENDPOINT = `${API_BASE_URL}/api/clients`;
