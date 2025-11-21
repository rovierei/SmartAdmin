import { apiRequest } from './client';

export function fetchServices() {
  return apiRequest('/services');
}

export function createService(payload) {
  return apiRequest('/services', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateService(id, payload) {
  return apiRequest(`/services/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function toggleService(id, is_active) {
  return apiRequest(`/services/${id}/toggle`, {
    method: 'PATCH',
    body: JSON.stringify({ is_active })
  });
}
