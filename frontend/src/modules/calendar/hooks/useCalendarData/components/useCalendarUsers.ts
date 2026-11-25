import { useState, useEffect, useMemo } from 'react';
import { getUsersByRoleApi, type UserOption } from '../../../api/users.api';

/**
 * Custom hook para la carga y memorización de usuarios por rol (Soporte y Técnicos).
 */
export const useCalendarUsers = () => {
  const [supportUsers, setSupportUsers] = useState<UserOption[]>([]);
  const [techUsers, setTechUsers] = useState<UserOption[]>([]);

  useEffect(() => {
    getUsersByRoleApi('SUPPORT')
      .then(setSupportUsers)
      .catch((err) => console.error('Error al cargar soporte:', err));

    getUsersByRoleApi('TECHNICIAN')
      .then(setTechUsers)
      .catch((err) => console.error('Error al cargar técnicos:', err));
  }, []);

  const supportOptions = useMemo(
    () => supportUsers.map((user) => user.fullName),
    [supportUsers]
  );

  const technicianOptions = useMemo(
    () => techUsers.map((user) => user.fullName),
    [techUsers]
  );

  return { supportUsers, techUsers, supportOptions, technicianOptions };
};