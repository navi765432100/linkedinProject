import { apiClient } from "./axios";
import { routes } from "./routes";

export const login = (data: unknown) => {
  return apiClient({
    method: routes.LOGIN.METHOD,
    url: routes.LOGIN.URL,
    data,
  });
};
export const chat = (data: unknown) => {
  return apiClient({
    method: routes.CHAT.METHOD,
    url: routes.CHAT.URL,
    data,
  });
};
