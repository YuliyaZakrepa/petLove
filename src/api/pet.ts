import { api } from "./api";
export interface Pet {
  _id: string;
  name: string;
  title: string;
  imgURL: string;
  species: string;
  birthday: string;
  sex: string;
  createdAt: string;
  updatedAt: string;
}
export async function removePet(id: string) {
  await api.delete(`/users/current/pets/remove/${id}`);
}
