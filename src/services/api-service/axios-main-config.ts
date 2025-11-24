import { useRefreshAccess } from "@/store";
import type { APIError } from "@/types/api-globals";
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useEffect } from "react";

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const apiUrl = `${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_END_POINT}${import.meta.env.VITE_API_VERSION}`;
let isRefreshing = false;
let queue: any[] = [];

const processQueue = (error: any, data?: any) => {
  queue.forEach((promise) => (error ? promise.reject(error) : promise.resolve(data)));
  queue = [];
};

export const axiosMainInstance = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
  headers: { Accept: "application/json", "Content-Type": "application/json" },
});

export function useAxiosMainConfig() {
  const { mutateAsync: refreshAccess } = useRefreshAccess();

  useEffect(() => {
    const requestInterceptor = axiosMainInstance.interceptors.request.use(
      (config) => {
        config.headers["Accept-Language"] = "en";
        return config;
      },
      (error: AxiosError) => Promise.reject(error)
    );

    const responseInterceptor = axiosMainInstance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError<APIError>) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;
        if (error.response?.status !== 401 || originalRequest._retry || originalRequest.url?.includes(import.meta.env.VITE_API_REFRESH_ACCESS_ENDPOINT))
          return Promise.reject(error);
        originalRequest._retry = true;

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            queue.push({ resolve, reject });
          }).then(() => axiosMainInstance(originalRequest));
        }

        isRefreshing = true;
        try {
          await refreshAccess();
          processQueue(null);
          return axiosMainInstance(originalRequest);
        } catch (err) {
          processQueue(err);
          return Promise.reject(err);
        } finally {
          isRefreshing = false;
        }
      }
    );

    return () => {
      axiosMainInstance.interceptors.request.eject(requestInterceptor);
      axiosMainInstance.interceptors.response.eject(responseInterceptor);
    };
  }, []);
}
