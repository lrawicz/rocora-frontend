import { Building } from './building';
import { Contract } from './contract';

export const LOCATION_STATUSES = [
  "ALQUILADO",
  "OFICINA",
  "EN_REPARACIÓN",
  "A_LA_VENTA",
  "DISPONIBLE_PARA_ALQUILAR",
  "DEPOSITO"
] as const;

export type LocationStatus = typeof LOCATION_STATUSES[number];

export interface Location {
  id: number;
  name: string;
  status: LocationStatus;
  additionalInfo: string;
  building: Building;
  contracts: Contract[];
}
