import { mainApi } from "@/services";
import type { APIError, Pagination_Request } from "@/types/api-globals";
import type {
  CreateTodo_Request,
  CreateTodo_Response,
  DeleteTodo_Request,
  DeleteTodo_Response,
  FindAllTodos_Response,
  FindOneTodo_Request,
  Todo,
  UpdateTodo_Request,
  UpdateTodo_Response,
} from "@/types/entities";

const endpoints = {
  findAll: import.meta.env.VITE_API_FIND_ALL_TODOS_ENDPOINT as string,
  findOne: import.meta.env.VITE_API_FIND_ONE_TODO_ENDPOINT as string,
  createOne: import.meta.env.VITE_API_CREATE_TODO_ENDPOINT as string,
  updateOne: import.meta.env.VITE_API_UPDATE_TODO_ENDPOINT as string,
  deleteOne: import.meta.env.VITE_API_DELETE_TODO_ENDPOINT as string,
};

export function findAll(requestBody?: Pagination_Request) {
  return mainApi.getRequest<FindAllTodos_Response, APIError>(endpoints.findAll, { params: requestBody });
}

export function findOne(requestBody: FindOneTodo_Request) {
  return mainApi.getRequest<Todo, APIError>(endpoints.findOne + requestBody.id);
}

export function createOne(requestBody: CreateTodo_Request) {
  return mainApi.postRequest<CreateTodo_Request, CreateTodo_Response, APIError>(endpoints.createOne, requestBody);
}

export function updateOne(requestBody: UpdateTodo_Request) {
  return mainApi.postRequest<UpdateTodo_Request, UpdateTodo_Response, APIError>(endpoints.updateOne + requestBody.id, requestBody);
}

export function deleteOne(requestBody: DeleteTodo_Request) {
  return mainApi.deleteRequest<DeleteTodo_Request, DeleteTodo_Response, APIError>(endpoints.deleteOne + requestBody.id);
}
