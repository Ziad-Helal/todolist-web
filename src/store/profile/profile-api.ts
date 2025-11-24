import { mainApi } from "@/services";
import type { APIError } from "@/types/api-globals";
import type { User } from "@/types/entities";

const endpoints = {
  getProfile: import.meta.env.VITE_API_GET_PROFILE_ENDPOINT as string,
};

export function getProfile() {
  return mainApi.getRequest<User, APIError>(endpoints.getProfile);
}
