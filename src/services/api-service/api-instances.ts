import { MainApi } from "./api";
import { axiosMainInstance } from "./axios-main-config";

export const mainApi = new MainApi(axiosMainInstance);
