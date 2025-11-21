import { apiRequest } from './client';

export function fetchPatients() {
  return apiRequest('/patients');
}

export function fetchPatientById(id) {
  return apiRequest(`/patients/${id}`);
}
