// src/services/api.js
import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

function errorMessage(err) {
  if (err.code === 'ECONNABORTED') return 'Tempo esgotado (timeout).';
  if (err.response) return `Erro ${err.response.status} ao carregar dados.`;
  if (err.name === 'CanceledError') return 'Requisição cancelada.';
  return 'Falha de rede. Verifique sua conexão.';
}

export async function fetchProductsByCategory(category, opts = {}) {
  try {
    const { signal } = opts;
    const url = `/products/category/${encodeURIComponent(category)}`;
    const { data } = await api.get(url, { signal });
    return data?.products ?? [];
  } catch (err) {
    throw new Error(errorMessage(err));
  }
}

export async function fetchProductById(id, opts = {}) {
  try {
    const { signal } = opts;
    const { data } = await api.get(`/products/${id}`, { signal });
    return data;
  } catch (err) {
    throw new Error(errorMessage(err));
  }
}
