// src/modules/clients/components/AddClientModal/AddClientModal.tsx
import React, { useState } from 'react';
import { clientService } from '../../services/clientServices';
import './AddClientModal.css';

interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClientAdded: () => void;
}

export const AddClientModal: React.FC<AddClientModalProps> = ({ isOpen, onClose, onClientAdded }) => {
  const [formData, setFormData] = useState({
    customerId: '',
    fullName: '',
    phone: '',
    address: '',
    internetPlan: 'Fibra 100 Mbps',
    ipAddress: '',
    cutoffDay: 5,
  });

  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload: any = {
  ...formData,
  customerId: formData.customerId ? Number(formData.customerId) : undefined,
  fullName: formData.fullName.trim() || undefined,
  phone: formData.phone.trim() || undefined,
  address: formData.address.trim() || undefined,
};

    await clientService.createClient(payload);
      onClientAdded();
      onClose();
    } catch (error) {
      console.error('Error al guardar el cliente:', error);
      alert('Error al guardar el cliente');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3 className="modal-title">Registrar Nuevo Cliente</h3>
        <form onSubmit={handleSubmit} className="modal-form">
          
          <div className="form-group">
            <label className="form-label">ID de Cliente (Opcional - Si viene del Chat):</label>
            <input type="number" name="customerId" className="form-input" placeholder="Ej: 5" value={formData.customerId} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Nombre Completo:</label>
            <input type="text" name="fullName" className="form-input" value={formData.fullName} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Teléfono:</label>
            <input type="text" name="phone" className="form-input" value={formData.phone} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Dirección:</label>
            <input type="text" name="address" className="form-input" value={formData.address} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">IP Asignada (Opcional):</label>
            <input type="text" name="ipAddress" className="form-input" value={formData.ipAddress} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Plan de Internet:</label>
            <select name="internetPlan" className="form-select" value={formData.internetPlan} onChange={handleChange}>
              <option value="Fibra 50 Mbps">Fibra 50 Mbps</option>
              <option value="Fibra 100 Mbps">Fibra 100 Mbps</option>
              <option value="Fibra 200 Mbps">Fibra 200 Mbps</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>Cancelar</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar Cliente'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};