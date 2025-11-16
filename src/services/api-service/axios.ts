import axios, { AxiosError } from "axios";
import { useEffect } from "react";

const apiUrl = `${import.meta.env.VITE_API_BASE_URL}${import.meta.env.VITE_API_END_POINT}${import.meta.env.VITE_API_VERSION}`;

export default function useAxios() {
  useEffect(() => {
    axiosHeadersSetup();

    const requestInterceptor = axios.interceptors.request.use(
      (config) => config,
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => Promise.reject(error)
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  return { axios };
}

export function axiosHeadersSetup() {
  axios.defaults.baseURL = apiUrl;
  axios.defaults.headers.common["Accept"] = "application/json";
  axios.defaults.headers.common["Content-Type"] = "application/json";
  axios.defaults.headers.common["Accept-Language"] = "en";
}
