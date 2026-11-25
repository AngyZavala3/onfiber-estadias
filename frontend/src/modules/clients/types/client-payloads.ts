export interface CreateClientPayload {
  fullName: string;
  phone: string;
  address: string;
  internetPlan: string;
  ipAddress?: string;
  routerMac?: string;
  cutoffDay?: number;
}

export interface UpdateClientPayload {
  id?: string | number;
  customerId?: string | number;
  fullName?: string;
  phone?: string;
  address?: string;
  plan?: string;
  internetPlan?: string;
  status?: string;
  ipAddress?: string;
  cutoffDay?: number;
  billingCutoffDay?: string | number;
}
