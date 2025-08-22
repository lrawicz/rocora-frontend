import { Contract } from '../interfaces/contract';
import BaseService from './BaseService';


class ContractService extends BaseService<Contract>{
  constructor(){
    super("contract")
  }
}

export const constractService = new ContractService();