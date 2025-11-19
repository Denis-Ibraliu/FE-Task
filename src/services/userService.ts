import axios from 'axios';
import { User, UserFormData } from '../types/user';

const api = axios.create({
  baseURL: 'http://localhost:8000/users',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userService = {
  async getAll(): Promise<User[]> {
    const response = await api.get<User[]>('');
    return response.data;
  },

  async getById(id: number): Promise<User> {
    const response = await api.get<User>(`/${id}`);
    return response.data;
  },

  async create(userData: UserFormData): Promise<User> {
    const user = {
      name: userData.name,
      username: userData.username,
      email: userData.email,
      phone: userData.phone,
      address: {
        street: userData.address,
        suite: '',
        city: userData.city,
        zipcode: userData.zipcode,
        geo: {
          lat: '0',
          lng: '0',
        },
      },
      website: userData.website,
      company: {
        name: '',
        catchPhrase: '',
        bs: '',
      },
    };

    const response = await api.post<User>('', user);
    return response.data;
  },

  async update(id: number, userData: UserFormData): Promise<User> {
    const existingUser = await this.getById(id);

    const updatedUser = {
      ...existingUser,
      name: userData.name,
      username: userData.username,
      email: userData.email,
      phone: userData.phone,
      website: userData.website,
      address: {
        ...existingUser.address,
        street: userData.address,
        city: userData.city,
        zipcode: userData.zipcode,
      },
    };

    const response = await api.put<User>(`/${id}`, updatedUser);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/${id}`);
  },
};
