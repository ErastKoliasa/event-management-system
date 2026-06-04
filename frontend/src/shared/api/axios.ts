import axios from 'axios';
import { extractApiErrorMessage } from '@/shared/utils/get-error-message';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': process.env.NEXT_PUBLIC_API_KEY ?? 'dev-api-key',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data
      ? extractApiErrorMessage(error.response.data)
      : (error.message ?? 'An unexpected error occurred');
    return Promise.reject(new Error(message));
  },
);
