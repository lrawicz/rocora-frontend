import { Payment } from '../interfaces/payment';
import BaseService from './BaseService';


class Paymentervice extends BaseService<Payment>{
  constructor(){
    super("payment")
  }
}

export const paymentService = new Paymentervice();