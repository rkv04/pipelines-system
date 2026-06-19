import axios, { type InternalAxiosRequestConfig } from "axios";
import { getApiErrorMessage } from "../lib/apiErrors";
import { notify } from "../lib/notifications";
import type { RefreshResponse } from "../../features/auth/types/auth.types";


const BASE_URL = "/api";

export const tokenStorage = {
  get: () => localStorage.getItem('accessToken'),
  set: (token: string) => localStorage.setItem('accessToken', token),
  clear: () => localStorage.removeItem('accessToken'),
};

export const publicApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true
});

export const privateApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true
});

privateApi.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}
);

let isRefreshing = false;
let refreshQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null) => {
  refreshQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve(token!)
  );
  refreshQueue = [];
};

privateApi.interceptors.response.use(
  (response) => response,
  async (error) => {

    if (error.response?.status === 500) {
      notify.error(getApiErrorMessage(error)!, 'Ошибка сервера');
      return Promise.reject(error);
    }

    const originalRequest = error.config;

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        refreshQueue.push({ resolve, reject });
      }).then(token => {
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return privateApi(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const { data } = await publicApi.post<RefreshResponse>('/auth/refresh');
      tokenStorage.set(data.accessToken);
      processQueue(null, data.accessToken);
      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
      return privateApi(originalRequest);
    }
    catch (refreshError) {
      processQueue(refreshError, null);
      tokenStorage.clear();

      window.location.href = '/login';
      return Promise.reject(refreshError);
    }
    finally {
      isRefreshing = false;
    }
  }
);

publicApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 500) {
      notify.error(getApiErrorMessage(error)!, 'Ошибка сервера');
    }
    return Promise.reject(error);
  }
);