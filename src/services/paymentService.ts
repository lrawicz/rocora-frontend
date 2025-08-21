import api from './api';
import { Payment, PaymentType } from '../interfaces/payment';
import { Pagination } from '../interfaces/pagination';

export const getAllPayments = async (page: number, limit: number, filters: any = {}): Promise<Pagination<Payment>> => {
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  Object.keys(filters).forEach(key => {
    if (filters[key]) {
      queryParams.append(key, filters[key]);
    }
  });

  const response = await api.get(`/payment?${queryParams.toString()}`);
  return response.data;
};

export const getPaymentById = async (id: number): Promise<Payment> => {
  const response = await api.get(`/payment/${id}`);
  return response.data;
};

export const createPayment = async (data: { date: Date; amount: number; type: PaymentType; contractId: number; }): Promise<Payment> => {
  const response = await api.post('/payment', data);
  return response.data;
};

export const updatePayment = async (id: number, data: { date: Date; amount: number; type: PaymentType; contractId: number; }): Promise<Payment> => {
  const response = await api.put(`/payment/${id}`, data);
  return response.data;
};

export const removePayment = async (id: number): Promise<void> => {
  await api.delete(`/payment/${id}`);
};
