import { AxiosError, type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from "axios";
import { stringify } from "qs";

export class MainApi {
  private axiosInstance;
  constructor(axiosInstance: AxiosInstance) {
    this.axiosInstance = axiosInstance;
  }

  /**
   * Performs a GET request using an Axios instance.
   *
   * @template ResponseType - The expected type of the response data.
   * @template ErrorType - The expected type of the error response.
   * @param {string} endpoint - The URL endpoint for the GET request.
   * @param {AxiosRequestConfig<void>} [config] - Optional Axios configuration for the request.
   * @returns {Promise<ResponseType>} A promise that resolves to the response data of type ResponseType.
   * @throws {AxiosError<ErrorType>} Throws an AxiosError if the request fails.
   */
  getRequest<ResponseType, ErrorType>(endpoint: string, config?: AxiosRequestConfig<void>) {
    return this.axiosInstance
      .get<ResponseType, AxiosResponse<ResponseType, void>, void>(endpoint, {
        paramsSerializer: (params) => stringify(params, { arrayFormat: "repeat", allowDots: true }),
        ...config,
      })
      .then(({ data }) => data)
      .catch((error: AxiosError<ErrorType>) => Promise.reject(error));
  }

  /**
   * Performs a POST request to the specified endpoint using Axios.
   *
   * @template RequestBodyType - The type of the request body.
   * @template ResponseType - The expected type of the response data.
   * @template ErrorType - The expected type of the error response.
   * @param {string} endpoint - The URL endpoint for the POST request.
   * @param {RequestBodyType} requestBody - The data to be sent as the request body.
   * @param {AxiosRequestConfig<RequestBodyType>} [config] - Optional Axios configuration for the request.
   * @returns {Promise<ResponseType>} A promise that resolves to the Axios response, containing the response data of type ResponseType.
   * @throws {AxiosError<ErrorType, RequestBodyType>} Throws an AxiosError if the request fails.
   */
  postRequest<RequestBodyType, ResponseType, ErrorType>(endpoint: string, requestBody: RequestBodyType, config?: AxiosRequestConfig<RequestBodyType>) {
    return this.axiosInstance
      .post<RequestBodyType, AxiosResponse<ResponseType, RequestBodyType>, RequestBodyType>(endpoint, requestBody, config)
      .then(({ data }) => data)
      .catch((error: AxiosError<ErrorType>) => Promise.reject(error));
  }

  /**
   * Performs a PUT request to the specified endpoint using Axios.
   *
   * @template RequestBodyType - The type of the request body.
   * @template ResponseType - The expected type of the response data.
   * @template ErrorType - The expected type of the error response.
   * @param {string} endpoint - The URL endpoint for the PUT request.
   * @param {RequestBodyType} requestBody - The data to be sent as the request body.
   * @param {AxiosRequestConfig<RequestBodyType>} [config] - Optional Axios configuration for the request.
   * @returns {Promise<ResponseType>} A promise that resolves to the Axios response, containing the response data of type ResponseType.
   * @throws {AxiosError<ErrorType, RequestBodyType>} Throws an AxiosError if the request fails.
   */
  putRequest<RequestBodyType, ResponseType, ErrorType>(endpoint: string, requestBody: RequestBodyType, config?: AxiosRequestConfig<RequestBodyType>) {
    return this.axiosInstance
      .put<RequestBodyType, AxiosResponse<ResponseType, RequestBodyType>, RequestBodyType>(endpoint, requestBody, config)
      .then(({ data }) => data)
      .catch((error: AxiosError<ErrorType>) => Promise.reject(error));
  }

  /**
   * Performs a PATCH request to the specified endpoint using Axios.
   *
   * @param {RequestBodyType} requestBody - The data to be sent as the request body.
   * @template ResponseType - The expected type of the response data.
   * @template ErrorType - The expected type of the error response.
   * @param {string} endpoint - The URL endpoint for the PATCH request.
   * @param {AxiosRequestConfig<RequestBodyType>} [config] - Optional Axios configuration for the request.
   * @returns {Promise<ResponseType>} A promise that resolves to the response data of type ResponseType.
   * @throws {AxiosError<ErrorType>} Throws an AxiosError if the request fails.
   */
  patchRequest<RequestBodyType, ResponseType, ErrorType>(endpoint: string, requestBody: RequestBodyType, config?: AxiosRequestConfig<RequestBodyType>) {
    return this.axiosInstance
      .patch<RequestBodyType, AxiosResponse<ResponseType, RequestBodyType>, RequestBodyType>(endpoint, requestBody, config)
      .then(({ data }) => data)
      .catch((error: AxiosError<ErrorType>) => Promise.reject(error));
  }

  /**
   * Performs a DELETE request to the specified endpoint using Axios.
   *
   * @param {RequestBodyType} requestBody - The data to be sent as the request body.
   * @template ResponseType - The expected type of the response data.
   * @template ErrorType - The expected type of the error response.
   * @param {string} endpoint - The URL endpoint for the DELETE request.
   * @param {AxiosRequestConfig<RequestBodyType>} [config] - Optional Axios configuration for the request.
   * @returns {Promise<ResponseType>} A promise that resolves to the response data of type ResponseType.
   * @throws {AxiosError<ErrorType>} Throws an AxiosError if the request fails.
   */
  deleteRequest<RequestBodyType, ResponseType, ErrorType>(endpoint: string, config?: AxiosRequestConfig<RequestBodyType>) {
    return this.axiosInstance
      .delete<ResponseType, AxiosResponse<ResponseType, RequestBodyType>, RequestBodyType>(endpoint, config)
      .then(({ data }) => data)
      .catch((error: AxiosError<ErrorType>) => Promise.reject(error));
  }
}
