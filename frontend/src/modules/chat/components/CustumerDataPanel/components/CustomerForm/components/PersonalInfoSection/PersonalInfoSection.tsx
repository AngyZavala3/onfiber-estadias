import React from 'react';
import { FormField } from '../../../AppointmentForm/components/formfield/FormField';
import { type CustomerFormData } from '../../types/customerForm.types';

interface PersonalInfoSectionProps {
  formData: CustomerFormData;
  onChange: (field: keyof CustomerFormData, value: string) => void;
}

/**
 * Sección de campos de información personal y de contacto del cliente.
 */
export const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({
  formData,
  onChange,
}) => (
  <>
    <FormField
      label="Nombre Completo"
      value={formData.fullName}
      onChange={(val) => onChange('fullName', val)}
    />

    <FormField
      label="Dirección Física"
      value={formData.address}
      onChange={(val) => onChange('address', val)}
    />

    <FormField
      label="Teléfono"
      value={formData.phone}
      onChange={(val) => onChange('phone', val)}
    />

    <FormField
      label="Telegram"
      value={formData.telegramChatId}
      placeholder="ID de chat de Telegram"
      onChange={(val) => onChange('telegramChatId', val)}
    />
  </>
);