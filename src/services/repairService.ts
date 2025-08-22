import BaseService from './BaseService';
import { Repair } from '../interfaces/repair';


class RepairService extends BaseService<Repair>{
  constructor(){
    super("repair")
  }
}

export const repairService = new RepairService();