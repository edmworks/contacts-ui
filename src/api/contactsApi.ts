  import axios from 'axios';
  import type { Contact, ContactsResponse, ContactFormData } from '../types/Contact';

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
  });

  export async function getContacts(params: {
    q?: string;
    tag?: string;
    favourite?: boolean;
    sort?: string;
    limit?: number;
    offset?: number;
  }): Promise<ContactsResponse> {
    const { data } = await api.get('/api/contacts', { params });
    return data;
  }

  export async function getContact(id: number): Promise<Contact> {
    const { data } = await api.get(`/api/contacts/${id}`);
    return data;
  }

  export async function createContact(payload: ContactFormData): Promise<Contact> {
    const { data } = await api.post('/api/contacts', payload);
    return data;
  }

  export async function updateContact(id: number, payload: ContactFormData): Promise<Contact> {
    const { data } = await api.put(`/api/contacts/${id}`, payload);
    return data;
  }

  export async function toggleFavourite(id: number, is_favourite: boolean): Promise<Contact> {
    const { data } = await api.patch(`/api/contacts/${id}`, { is_favourite });
    return data;
  }

  export async function deleteContact(id: number): Promise<void> {
    await api.delete(`/api/contacts/${id}`);
  }