import axios from 'axios';

const api = axios.create({
  baseURL: 'https://g2-cookbook.propulsion-learn.ch/backend/api/',
  withCredentials: true,
});

export default api;