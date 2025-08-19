import { Location } from './location';
import { Payment } from './payment';

export type TaskAmount = {
  amount: number;
  startDate: Date;
  months: number;
};

export type ContractStatus = "ACTIVO" | "VENCIDO" | "JUICIO";

export interface Contract {
  id: number;
  tenant: string;
  tenantDNI: string;
  startDate: Date;
  endDate: Date;
  sheduleAmount: TaskAmount[];
  status: ContractStatus;
  location: Location;
  payments: Payment[];
}
