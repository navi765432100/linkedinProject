import axios, { AxiosRequestConfig } from "axios";

export interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  hideToastOnError?: boolean;
}

export const TOKEN = "web-token";
export function getToken() {
  return localStorage.getItem(TOKEN);
}

export const apiClient = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json; charset=utf-8",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const accessToken = getToken();

    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const config = error.config as CustomAxiosRequestConfig;

    if (!config?.hideToastOnError) {
      let message = null;

      if (!navigator.onLine) {
        message = "Network unavailable. Please check your internet connection.";
      } else if (error?.code === "ERR_NETWORK") {
        // Cannot reach server at all
        message =
          "Cannot connect to service. Please check your connection and try again.";
      } else if (error?.status === 502) {
        // Gateway error - likely deployment
        message = "System update ongoing. Please retry in a bit.";
      } else if (error?.status === 503) {
        // Service explicitly unavailable
        message =
          "Service temporarily unavailable for maintenance. Please try again shortly.";
      } else if (error?.status === 500) {
        // Internal server error
        message =
          "Something went wrong on our end. We've been notified and are working on it.";
      }

      if (message) {
        alert(message);
      }
    }

    if (error?.response?.status === 401) {
      //   removeToken();
      localStorage.clear();
      window.location.reload();
    }
    return Promise.reject(error);
  }
);
