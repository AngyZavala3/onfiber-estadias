export interface PaymentDetail {
  id: string | number;
  customerName: string;
  amount: number;
  date: string;
}

export interface PointData {
  month: string;
  value: number;
  details?: PaymentDetail[];
}

export interface PointCoord extends PointData {
  x: number;
  y: number;
}