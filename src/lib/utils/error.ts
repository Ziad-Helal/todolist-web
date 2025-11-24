import { badHint } from "@/services";
import type { APIError } from "@/types/api-globals";
import type { AxiosError } from "axios";

export function hintError(error: AxiosError<APIError>) {
  badHint(getErrorMessage(error));
}

export function getErrorMessage(error: AxiosError<APIError>) {
  return error.response?.data.message || error.message;
}

export function getErrorDetails(error: AxiosError<APIError>) {
  return error.response?.data.details || null;
}
