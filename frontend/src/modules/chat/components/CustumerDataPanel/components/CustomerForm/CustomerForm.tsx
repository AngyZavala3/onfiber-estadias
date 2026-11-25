import React, { useState } from 'react';
import { PersonalInfoSection } from './components/PersonalInfoSection/PersonalInfoSection';
import { ServiceInfoSection } from './components/ServiceInfoSection/ServiceInfoSection';
import { type CustomerFormProps } from './types/customerForm.types';
import './CustomerForm.css';

/**
 * Formulario de gestión y actualización de datos del cliente.
 * Reutiliza FormField y agrupa la vista en secciones por dominio.
 */
export const CustomerForm: React.FC<CustomerFormProps> = ({
  formData,
  onFormDataChange,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit(e);
      alert('¡Datos guardados correctamente!');
    } catch (error) {
      console.error('Error al guardar datos:', error);
      alert('Ocurrió un error al guardar los datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="customer-data-form" onSubmit={handleSubmit}>
      {/* Información Personal */}
      <PersonalInfoSection formData={formData} onChange={onFormDataChange} />

      {/* Información del Servicio */}
      <ServiceInfoSection formData={formData} onChange={onFormDataChange} />

      <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar datos'}
      </button>
    </form>
  );
};