import api from './api';
import { Location, LocationStatus } from '../interfaces/location';
import { Pagination } from '../interfaces/pagination';

export const getAllLocations = async (page: number, limit: number, filters: any = {}): Promise<Pagination<Location>> => {
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  Object.keys(filters).forEach(key => {
    if (filters[key]) {
      queryParams.append(key, filters[key]);
    }
  });

  const response = await api.get(`/location?${queryParams.toString()}`);
  return response.data;
};

export const getLocationByName = async (name: string): Promise<Location> => {
  const response = await api.get(`/location/getByName/${name}`);
  return response.data;
};

export const getLocationById = async (id: number): Promise<Location> => {
  const response = await api.get(`/location/${id}`);
  return response.data;
};

export const createLocation = async (data: { name: string; status: LocationStatus; additionalInfo: string; buildingId: number; }): Promise<Location> => {
  const response = await api.post('/location', data);
  return response.data;
};

export const updateLocation = async (id: number, data: { name: string; status: LocationStatus; additionalInfo: string; buildingId: number; }): Promise<Location> => {
  const response = await api.put(`/location/${id}`, data);
  return response.data;
};

export const removeLocation = async (id: number): Promise<void> => {
  await api.delete(`/location/${id}`);
};
