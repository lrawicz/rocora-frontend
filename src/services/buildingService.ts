import { Building } from '../interfaces/building';
import BaseService from './BaseService';


class BuildingService extends BaseService<Building>{
  constructor(){
    super("building")
  }
}

export const buildingService = new BuildingService();