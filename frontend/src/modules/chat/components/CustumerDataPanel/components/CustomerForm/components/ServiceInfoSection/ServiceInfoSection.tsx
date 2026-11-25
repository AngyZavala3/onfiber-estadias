import React from 'react';
import { FormField } from '../../../AppointmentForm/components/formfield/FormField';
import { type CustomerFormData } from '../../types/customerForm.types';

interface ServiceInfoSectionProps {
  formData: CustomerFormData;
  onChange: (field: keyof CustomerFormData, value: string) => void;
}

/**
 * Sección de campos sobre la contratación del servicio.
 */
export const ServiceInfoSection: React.FC<ServiceInfoSectionProps> = ({
  formData,
  onChange,
}) => (
  <FormField
    label="Plan de Internet"
    value={formData.internetPlan}
    onChange={(val) => onChange('internetPlan', val)}
  />
);