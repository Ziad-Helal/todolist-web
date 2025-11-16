import type { Pagination } from "@/types/api-globals";

export interface Todo extends CreateTodo_Request {
  id: string;
}

export interface FindAllTodos_Response {
  items: Todo[];
  metadata: Pagination;
}

export interface FindOneTodo_Request {
  id: string;
}

export interface CreateTodo_Request {}

export type CreateTodo_Response = string;

export interface UpdateTodo_Request extends Partial<CreateTodo_Request> {
  id: string;
}

export type UpdateTodo_Response = string;

export interface DeleteTodo_Request {
  id: string;
}

export type DeleteTodo_Response = string;
