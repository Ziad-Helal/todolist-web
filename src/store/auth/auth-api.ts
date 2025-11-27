import { mainApi } from "@/services";
import type { APIError } from "@/types/api-globals";
import type { SignIn_Request, SignUp_Request, User } from "@/types/entities";

const endpoints = {
  signIn: import.meta.env.VITE_API_SIGN_IN_ENDPOINT as string,
  signUp: import.meta.env.VITE_API_SIGN_UP_ENDPOINT as string,
  signOut: import.meta.env.VITE_API_SIGN_OUT_ENDPOINT as string,
  refreshAccess: import.meta.env.VITE_API_REFRESH_ACCESS_ENDPOINT as string,
};

export function signIn(requestBody: SignIn_Request) {
  return mainApi.postRequest<SignIn_Request, User, APIError>(endpoints.signIn, requestBody);
}

export function signUp(requestBody: SignUp_Request) {
  return mainApi.postRequest<SignUp_Request, User, APIError>(endpoints.signUp, requestBody);
}

export function signOut() {
  return mainApi.deleteRequest<void, string, APIError>(endpoints.signOut);
}

export function refreshAccess() {
  return mainApi.patchRequest<{}, User, APIError>(endpoints.refreshAccess, {});
}
