import api from './api';

/**
 * Application service - handles CRUD operations for job applications
 */
const applicationService = {
  getAll: async (params = {}) => {
    const response = await api.get('/applications', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/applications/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/applications', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/applications/${id}`, data);
    return response.data;
  },

  updateStatus: async (id, status, order) => {
    const response = await api.patch(`/applications/${id}/status`, { status, order });
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/applications/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/applications/stats');
    return response.data;
  },

  exportCSV: async () => {
    const response = await api.get('/applications/export/csv', {
      responseType: 'blob',
    });
    return response.data;
  },
};

export default applicationService;
