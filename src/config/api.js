import axios from "axios";
import { getCookie, sendCookie } from "../utils/cookie";
import { getNewToken } from "../services/getNewToken";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(
  (request) => {
    const accessToken = getCookie("accessToken");
    if (accessToken) {
      request.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = getCookie("refreshToken");
      const res = await getNewToken(refreshToken);

      if (!res?.response?.data) {
        return Promise.reject(error);
      }

      sendCookie(res.response.data);

      return api(originalRequest);
    }

    return Promise.reject(error);
  }
);

export { api };
