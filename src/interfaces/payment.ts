import { Contract } from './contract';

export const PAYMENT_TYPE = [
  "efectivo",
  "transferencia",
] as const;

export type PaymentType = typeof PAYMENT_TYPE[number];

export interface Payment {
  id: number;
  date: Date;
  amount: number;
  type: PaymentType;
  contract: Contract;
}
