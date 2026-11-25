export interface BajaItemDetail {
  id?: string | number;
  clientName?: string;
  reason?: string;
  date?: string;
  phone?: string;
  contractNumber?: string;
  plan?: string;
  address?: string;
}

export interface BarData {
  month?: string;
  label?: string;
  value?: number;
  details?: BajaItemDetail[];
  [key: string]: any;
}

export interface ProcessedBajaItem {
  label: string;
  value: number;
  details: BajaItemDetail[];
}