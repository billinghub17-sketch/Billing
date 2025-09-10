import api from './index.js';

export const presetsAPI = {
  // Get all presets
  getAll: async () => {
    const response = await api.get('/presets');
    return response.data;
  },

  // Get single preset
  getById: async (id) => {
    const response = await api.get(`/presets/${id}`);
    return response.data;
  },

  // Create preset
  create: async (presetData) => {
    const response = await api.post('/presets', presetData);
    return response.data;
  },

  // Update preset
  update: async (id, presetData) => {
    const response = await api.put(`/presets/${id}`, presetData);
    return response.data;
  },

  // Delete preset
  delete: async (id) => {
    const response = await api.delete(`/presets/${id}`);
    return response.data;
  }
};
