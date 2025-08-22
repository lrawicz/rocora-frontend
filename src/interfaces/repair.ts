import { Location } from './location';

export const REAPAIR_TYPE = [
  "REPARACIÓN","INVERSIÓN"
] as const;

export const REAPAIR_STATUS = [
  "REALIZADO", "PENDIENTE", "EN_DESARROLLO"
] as const;

export type RepairType = typeof REAPAIR_TYPE[number];
export type RepairStatus = typeof REAPAIR_STATUS[number];

export interface Repair {
  id: number;
  type: RepairType;
  date: Date;
  amount: number;
  detail:string;
  location: Location;
  status:RepairStatus
}
