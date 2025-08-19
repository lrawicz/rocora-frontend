import { Building } from './building';
import { Contract } from './contract';

export type LocationStatus = "ALQUILADO" | "OFICINA" | "EN_REPARACIÓN" | "A_LA_VENTA" | "DISPONIBLE_PARA_ALQUILAR" | "DEPOSITO";

export interface Location {
  id: number;
  name: string;
  status: LocationStatus;
  additionalInfo: string;
  building: Building;
  contracts: Contract[];
}
