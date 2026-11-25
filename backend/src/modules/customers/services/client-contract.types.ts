export interface CreateClientContractData {
  customerId?: number;
  fullName?: string;
  phone?: string;
  address?: string;
  internetPlan: string;
  ipAddress?: string;
  routerMac?: string;
  cutoffDay?: number;
}

export interface UpdateClientContractData {
  fullName?: string;
  phone?: string;
  address?: string;
  internetPlan?: string;
  ipAddress?: string;
  routerMac?: string;
  cutoffDay?: number;
  status?: string;
}
