/**
 * Modelo de datos del cliente para el formulario de edición.
 */
export interface CustomerFormData {
  fullName: string;
  address: string;
  phone: string;
  telegramChatId: string;
  internetPlan: string;
  lastPaymentDate?: string;
  lastPaymentStatus?: string;
}

/**
 * Propiedades del componente principal CustomerForm.
 */
export interface CustomerFormProps {
  formData: CustomerFormData;
  onFormDataChange: (field: keyof CustomerFormData, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}