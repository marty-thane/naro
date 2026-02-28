import axios, { AxiosError } from "axios";
import { BASE_PATH } from "./generated/base";

export const axiosInstance = axios.create({
  baseURL: BASE_PATH,
  headers: {
    "Content-Type": "application/json",
  },
});

export const setupInterceptors = (signOut: () => void) => {
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        // Token is expired or invalid, so we log out
        signOut();
      }
      return Promise.reject(error);
    },
  );
};
