import { buildUrl, apiConfig } from '../../../api/base';

export interface UserOption {
  id: number;
  fullName: string;
  email: string;
  role: string;
}


export const getUsersByRoleApi = async (
  role?: 'TECHNICIAN' | 'SUPPORT' | 'ADMIN',
): Promise<UserOption[]> => {
  const endpoint = role ? `/users?role=${role}` : '/users';
  const url = buildUrl(endpoint);

  const res = await fetch(url, {
    method: 'GET',
    headers: apiConfig.headers,
  });

  if (!res.ok) {
    throw new Error('Error al obtener la lista de usuarios');
  }

  return res.json();
};