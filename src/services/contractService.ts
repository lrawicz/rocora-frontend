import api from './api';
import { Contract, ContractStatus, TaskAmount } from '../interfaces/contract';
import { Pagination } from '../interfaces/pagination';

export const getAllContracts = async (page: number, limit: number, filters: any = {}): Promise<Pagination<Contract>> => {
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  Object.keys(filters).forEach(key => {
    if (filters[key]) {
      queryParams.append(key, filters[key]);
    }
  });

  const response = await api.get(`/contract?${queryParams.toString()}`);
  return response.data;
};

export const getContractsByLocationId = async (id: number): Promise<Contract[]> => {
  const response = await api.get(`/contract/getByLocationId/${id}`);
  return response.data;
};

export const getContractById = async (id: number): Promise<Contract> => {
  const response = await api.get(`/contract/${id}`);
  return response.data;
};

export const createContract = async (data: { tenant: string; tenantDNI: string; startDate: Date; endDate: Date; sheduleAmount: TaskAmount[]; status: ContractStatus; locationId: number; }): Promise<Contract> => {
  const response = await api.post('/contract', data);
  return response.data;
};

export const updateContract = async (id: number, data: { tenant: string; tenantDNI: string; startDate: Date; endDate: Date; sheduleAmount: TaskAmount[]; status: ContractStatus; locationId: number; }): Promise<Contract> => {
  const response = await api.put(`/contract/${id}`, data);
  return response.data;
};

export const removeContract = async (id: number): Promise<void> => {
  await api.delete(`/contract/${id}`);
};

export const getTotalDebt = async (id: number): Promise<number> => {
  const response = await api.get(`/contract/getTotalDebt/${id}`);
  return response.data;
};
