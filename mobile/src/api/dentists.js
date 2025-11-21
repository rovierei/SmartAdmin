import { apiRequest } from './client';

export function fetchDentists() {
  return apiRequest('/dentists');
}

export function fetchDentistById(id) {
  return apiRequest(`/dentists/${id}`);
}
