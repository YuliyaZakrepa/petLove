import { api } from "./api";
import { type Pet } from "./pet";
export interface Notice {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  token: string;
  noticesViewed: Notice[];
  noticesFavorites: Notice[];
}
export interface User {
  _id: string;
  name: string;
  email: string;
  token: string;
  noticesFavorites: Notice[];
  avatar?: string;
  phone?: string;
  pets: Pet[];
  createdAt: string;
  updatedAt: string;
}
export async function getCurrentUser() {
  const { data } = await api.get<User>("/users/current/full");
  return data;
}
