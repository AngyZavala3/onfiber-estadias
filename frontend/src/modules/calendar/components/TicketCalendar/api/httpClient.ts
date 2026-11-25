// src/api/httpClient.ts
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '');
export const API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`;

interface RequestOptions extends RequestInit {
  body?: any;
}

/*
 Cliente HTTP base centralizado para simplificar peticiones fetch.
 */
export const httpClient = async <T>(endpoint: string, options: RequestOptions = {}): Promise<T> => {
  const { body, headers, ...customConfig } = options;

  const config: RequestInit = {
    method: customConfig.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...customConfig,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${endpoint}`, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Error en la petición: ${response.status}`);
  }

  // Retorna true si es un No-Content (204) o castea el JSON
  if (response.status === 204) return true as unknown as T;
  return response.json();
};