import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { getCurrentUser } from "../api/auth";
import { clearToken } from "../api/api";

export function useCurrentUser() {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      try {
        return await getCurrentUser();
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          clearToken();
        }
        throw error;
      }
    },
    enabled: Boolean(localStorage.getItem("token")),
    retry: false,
    staleTime: Infinity,
  });
}
