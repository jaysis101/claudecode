import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const requirementsAPI = {
  // Get all requirements
  getAllRequirements: async () => {
    const response = await api.get('/requirements');
    return response.data;
  },

  // Get specific foundational requirement
  getFoundationalRequirement: async (frId) => {
    const response = await api.get(`/requirements/fr/${frId}`);
    return response.data;
  },

  // Get specific system requirement
  getSystemRequirement: async (srId) => {
    const response = await api.get(`/requirements/sr/${srId}`);
    return response.data;
  },

  // Filter by security level
  getRequirementsBySL: async (securityLevel) => {
    const response = await api.get(`/requirements/by-sl/${securityLevel}`);
    return response.data;
  },

  // Search requirements
  searchRequirements: async (query, type = null) => {
    const params = { q: query };
    if (type) params.type = type;
    const response = await api.get('/search', { params });
    return response.data;
  },

  // Get summary
  getSummary: async () => {
    const response = await api.get('/summary');
    return response.data;
  },

  // Export to CSV
  getExportURL: (sl = null) => {
    const params = sl ? `?sl=${sl}` : '';
    return `${API_BASE_URL}/export/csv${params}`;
  }
};

export default api;
