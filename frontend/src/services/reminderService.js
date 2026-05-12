import api from './api';

/**
 * Reminder service - handles CRUD for reminders
 */
const reminderService = {
  getAll: async () => {
    const response = await api.get('/reminders');
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/reminders', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/reminders/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/reminders/${id}`);
    return response.data;
  },

  toggleComplete: async (id) => {
    const response = await api.patch(`/reminders/${id}/complete`);
    return response.data;
  },
};

export default reminderService;
