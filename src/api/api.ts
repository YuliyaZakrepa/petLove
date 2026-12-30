import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});
export const setToken = (token: string) => {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
  localStorage.setItem("token", token);
};

const saved = localStorage.getItem("token");
if (saved) setToken(saved);

export const clearToken = () => {
  delete api.defaults.headers.common.Authorization;
  localStorage.removeItem("token");
};
