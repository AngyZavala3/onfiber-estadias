/* esta api se usa en src/modules/users/api/users.api.ts
src/modules/chat/api/chat.api.ts*/ 
const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '');
const API_PREFIX = BASE_URL.endsWith('/api') ? '' : '/api';

export const apiConfig = {
  baseUrl: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
};

/**
 * Construye la URL completa concatenando la base con el endpoint deseado.
 * @param path Endpoint relativo (ej. '/users' o 'chat/customers')
 */
export const buildUrl = (path: string): string => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${apiConfig.baseUrl}${API_PREFIX}${cleanPath}`;
};