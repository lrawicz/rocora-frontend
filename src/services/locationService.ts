import { Location } from '../interfaces/location';
import BaseService from './BaseService';


class LocationService extends BaseService<Location>{
  constructor(){
    super("location")
  }
}

export const locationService = new LocationService();