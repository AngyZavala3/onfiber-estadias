export interface CustomerDetail {
  id?: string | number;
  fullName?: string;
  razonSocial?: string;
  nombre?: string;
  phone?: string;
  createdAt?: string;
  created_at?: string;
  [key: string]: any;
}

export interface DataItem {
  label?: string;
  month?: string;
  mes?: string;
  value?: number;
  cantidad?: number;
  total?: number;
  customers?: CustomerDetail[];
  detalles?: CustomerDetail[];
  clientes?: CustomerDetail[];
  [key: string]: any;
}

export interface ProcessedChartItem {
  label: string;
  value: number;
  customers: any[];
}