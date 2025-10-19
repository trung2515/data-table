import axios from 'axios';

const api = axios.create({
  baseURL: 'https://microsoftedge.github.io/Demos/',
  timeout: 20_000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    const url = err?.config?.url;
    const message =
      (err?.response?.data && (err.response.data.message || err.response.data.error)) ||
      err?.message ||
      'Network error';
    return Promise.reject(new Error(`[${status ?? 'ERR'}] ${message} @ ${url ?? ''}`));
  }
);

export default api;