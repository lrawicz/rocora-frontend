import api from './api';
import { Pagination } from '../interfaces/pagination';
import { Interface } from 'readline';



export default abstract class BaseService<T> {
  name:string
  constructor(name: string){
    this.name = name
  }
  async getAllWithoutPagination (filters: any = {}): Promise<Pagination<T>>  {
    const queryParams = new URLSearchParams({
      page: "0",
      limit: "0",
    });
  
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        queryParams.append(key, filters[key]);
      }
    });
  
    const response = await api.get(`/${this.name}?${queryParams.toString()}`);
    return response.data;
  };
  async getAll (page: number, limit: number, filters: any = {}): Promise<Pagination<T>>  {
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
  
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        queryParams.append(key, filters[key]);
      }
    });
  
    const response = await api.get(`/${this.name}?${queryParams.toString()}`);
    return response.data;
  };
  
  async getById (id: number): Promise<T> {
    const response = await api.get(`/${this.name}/${id}`);
    return response.data;
  };
  
  async create  (data: any): Promise<T> {
    const response = await api.post(`/${this.name}`, data);
    return response.data;
  };
  
  async update (id: number, data: Partial<T>): Promise<T> {
    const response = await api.put(`/${this.name}/${id}`, data);
    return response.data;
  };
  
  async remove  (id: number): Promise<void> {
    await api.delete(`/${this.name}/${id}`);
  };
}
