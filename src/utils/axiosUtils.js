import axios from 'axios';

// Set VITE_BACK_END_URL_API in .env.development / Vercel env (e.g. http://localhost:4000)
const HOST = (import.meta.env.VITE_BACK_END_URL_API || '').replace(/\/$/, '');

const api = axios.create({ baseURL: HOST, timeout: 15000 });

// Product endpoints live under /api/products/...
export const axiosGet = async (url) => (await api.get(`/api/products/${url}`)).data;

// Blog endpoints live under /api/...
export const axiosGetBlog = async (url) => (await api.get(`/api/${url}`)).data;
