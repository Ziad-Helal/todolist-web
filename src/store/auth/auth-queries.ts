import { hintError } from "@/lib/utils";
import { goodHint } from "@/services";
import { queryKeys } from "@/store";
import type { APIError } from "@/types/api-globals";
import type { SignIn_Request, SignUp_Request, User } from "@/types/entities";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { refreshAccess, signIn, signOut, signUp } from "./auth-api";

export function useSignIn() {
  const queryClient = useQueryClient();
  return useMutation<User, AxiosError<APIError, SignIn_Request>, SignIn_Request>({
    mutationFn: (requestBody) => signIn(requestBody),
    onSuccess: (response) => {
      queryClient.setQueryData([queryKeys.user], response);
    },
    onError(error) {
      hintError(error);
      queryClient.setQueryData([queryKeys.user], null);
    },
  });
}

export function useSignUp() {
  const queryClient = useQueryClient();
  return useMutation<User, AxiosError<APIError, SignUp_Request>, SignUp_Request>({
    mutationFn: (requestBody) => signUp(requestBody),
    onSuccess: (response) => {
      queryClient.setQueryData([queryKeys.user], response);
    },
    onError() {
      queryClient.setQueryData([queryKeys.user], null);
    },
  });
}

export function useSignOut() {
  const queryClient = useQueryClient();
  return useMutation<string, AxiosError<APIError, void>, void>({
    mutationFn: signOut,
    onSuccess: (response) => {
      goodHint(response);
      queryClient.setQueryData([queryKeys.user], null);
    },
    onError() {
      queryClient.setQueryData([queryKeys.user], null);
    },
  });
}

export function useRefreshAccess() {
  const queryClient = useQueryClient();
  return useMutation<User, AxiosError<APIError, void>, void>({
    mutationFn: refreshAccess,
    onSuccess: (response) => {
      queryClient.setQueryData([queryKeys.user], response);
    },
    onError() {
      queryClient.setQueryData([queryKeys.user], null);
    },
  });
}
