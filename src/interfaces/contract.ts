import { Location } from './location';
import { Payment } from './payment';

export type TaskAmount = {
  key: string;
  amount: number;
  startDate: Date;
  months: number;
};

export const CONTRACT_STATUSES = [
  "ACTIVO",
  "VENCIDO",
  "JUICIO"
] as const;

export type ContractStatus = typeof CONTRACT_STATUSES[number];

export interface Contract {
  id: number;
  tenant: string;
  tenantDNI: string;
  displayName: string;
  startDate: Date;
  endDate: Date;
  sheduleAmount: TaskAmount[];
  status: ContractStatus;
  location: Location;
  payments: Payment[];
}
