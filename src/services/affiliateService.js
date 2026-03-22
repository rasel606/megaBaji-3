// src/services/affiliateService.js
import api from './api';

export const affiliateService = {
  register: (data) => api.post('/affiliate/register', data),
  login: (data) => api.post('/affiliate/login', data),
  getStats: (affiliateId) => api.get(`/affiliate/stats/${affiliateId}`),
  getEarnings: (affiliateId) => api.get(`/affiliate/earnings/${affiliateId}`),
  updateProfile: (affiliateId, data) => api.put(`/affiliate/profile/${affiliateId}`, data),
};