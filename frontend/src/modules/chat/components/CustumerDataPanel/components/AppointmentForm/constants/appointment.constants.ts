/** Opción de hora habilitada en el rango 08 AM - 04 PM */
export interface TimeOption {
  value: string;
  label: string;
}

export const HOURS_OPTIONS: TimeOption[] = [
  { value: '08', label: '08 AM' },
  { value: '09', label: '09 AM' },
  { value: '10', label: '10 AM' },
  { value: '11', label: '11 AM' },
  { value: '12', label: '12 PM' },
  { value: '13', label: '01 PM' },
  { value: '14', label: '02 PM' },
  { value: '15', label: '03 PM' },
  { value: '16', label: '04 PM' },
];

export const MINUTES_OPTIONS: string[] = [
  '00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'
];