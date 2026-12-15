import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const fetchHealthStatus = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};

export const searchProducts = async (userNeed) => {
  const response = await apiClient.post('/products/search', { user_need: userNeed });
  return response.data;
};

export const getCircularOptions = async (category) => {
  const response = await apiClient.get(`/circular/options/${category}`);
  return response.data;
};

export const simulateImpact = async (productId, years, refills) => {
  const response = await apiClient.post('/impact/simulate', { product_id: productId, years_of_use: years, refills_per_day: refills });
  return response.data;
};

export const verifyGreenClaim = async (productName, claim) => {
  const response = await apiClient.post('/audit/verify-claim', { product_name: productName, marketing_claim: claim });
  return response.data;
};

export default apiClient;
