import { apiRequest } from './client';

export function fetchAppointments(params = {}) {
  const query = new URLSearchParams(params).toString();
  const queryString = query ? `?${query}` : '';
  return apiRequest(`/appointments${queryString}`);
}

export function fetchAppointmentById(id) {
  return apiRequest(`/appointments/${id}`);
}

export function createAppointment(payload) {
  return apiRequest('/appointments', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateAppointment(id, payload) {
  return apiRequest(`/appointments/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function cancelAppointment(id) {
  return apiRequest(`/appointments/${id}/cancel`, {
    method: 'PATCH'
  });
}

export function deleteAppointment(id) {
  return apiRequest(`/appointments/${id}`, {
    method: 'DELETE'
  });
}
