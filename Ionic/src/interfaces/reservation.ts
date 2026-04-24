export interface Reservation {
  id?: number;        // ← optionnel car absent à la création
  type: string;
  destination: string;
  date: string;
  persons: number;
  total: number;
  name: string;
  status: string;
}