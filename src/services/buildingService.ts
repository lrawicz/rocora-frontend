import api from './api';
import { Building } from '../interfaces/building';
import { Pagination } from '../interfaces/pagination';

const API_KEY = process.env.REACT_APP_API_KEY;

export const getAllBuildings = async (page: number, limit: number, filters: any = {}): Promise<Pagination<Building>> => {
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  Object.keys(filters).forEach(key => {
    if (filters[key]) {
      queryParams.append(key, filters[key]);
    }
  });

  const response = await api.get(`/building?${queryParams.toString()}`);
  return response.data;
};

export const getBuildingById = async (id: number): Promise<Building> => {
  const response = await api.get(`/building/${id}`);
  return response.data;
};

export const createBuilding = async (direction: string): Promise<Building> => {
  const response = await api.post('/building', { direction }, { headers: { 'x-api-key': API_KEY } });
  return response.data;
};

export const updateBuilding = async (id: number, direction: string): Promise<Building> => {
  const response = await api.put(`/building/${id}`, { direction }, { headers: { 'x-api-key': API_KEY } });
  return response.data;
};

export const removeBuilding = async (id: number): Promise<void> => {
  await api.delete(`/building/${id}`, { headers: { 'x-api-key': API_KEY } });
};
