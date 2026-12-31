import { api, setToken } from "./api";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  name: string;
  email: string;
  token: string;
}
export interface LoginData {
  email: string;
  password: string;
}
export async function registerUser(body: RegisterData) {
  const { data } = await api.post<AuthResponse>("/users/signup", body);
  setToken(data.token);
  return data;
}

export async function logoutUser() {
  const { data } = await api.delete("/users/signout");
  return data;
}
export async function loginUser(body: LoginData) {
  const { data } = await api.post<AuthResponse>("/users/signin", body);
  setToken(data.token);
  return data;
}
