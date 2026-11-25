export type ClientStatus = 'active' | 'suspended' | 'cancelled' | 'pending_installation';

export interface ClientServicePlan {
  planId: string;
  name: string;
  speedMbps: number;
  monthlyFee: number;
}

export interface ActiveClient {
  id: string;
  contractNumber: string;
  fullName: string;
  identityDocument: string;
  phoneNumber: string;
  email: string;
  installationAddress: string;
  status: ClientStatus;
  plan: ClientServicePlan;
  ipAddress: string;
  routerMac: string;
  billingCutoffDay: number;
  createdAt: string;
}