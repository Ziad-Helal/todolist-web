import type { Pagination_Response } from "@/types/api-globals";

export interface Todo extends CreateTodo_Request {
  id: string;
}

export interface FindAllTodos_Response extends Pagination_Response {
  data: Todo[];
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
