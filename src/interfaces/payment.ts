import { Contract } from './contract';

export type PaymentType = "efectivo" | "transferencia";

export interface Payment {
  id: number;
  date: Date;
  amount: number;
  type: PaymentType;
  contract: Contract;
}
