import { goodHint } from "@/services";
import { queryKeys } from "@/store";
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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { createOne, deleteOne, findAll, findOne, updateOne } from "./todos-api";

export function useFindAllTodos(pagination: Pagination_Request) {
  const query = useQuery<FindAllTodos_Response, AxiosError<APIError, Pagination_Request>, FindAllTodos_Response>({
    queryKey: [queryKeys.allTodos],
    queryFn: () => findAll(pagination),
  });

  // useEffect(() => {
  //   query.error && badHint(query.error.response?.data.title);
  // }, [query.error]);

  return query;
}

export function useFindOneTodo(requestBody: FindOneTodo_Request) {
  const query = useQuery<Todo, AxiosError<APIError, FindOneTodo_Request>, Todo>({
    queryKey: [queryKeys.allTodos, requestBody.id],
    queryFn: () => findOne(requestBody),
  });

  // useEffect(() => {
  //   query.error && badHint(query.error.response?.data.title);
  // }, [query.error]);

  return query;
}

export function useCreateTodo() {
  const queryClient = useQueryClient();
  const mutation = useMutation<CreateTodo_Response, AxiosError<APIError, CreateTodo_Request>, CreateTodo_Request>({
    mutationFn: (requestBody) => createOne(requestBody),
    onSuccess: (response) => {
      goodHint(response);
      queryClient.invalidateQueries({ queryKey: [queryKeys.allTodos] });
    },
    // onError: ({ response }) => {
    //   const error = response?.data;
    //   if (error) badHint(error.title);
    // },
  });
  return mutation;
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();
  const mutation = useMutation<UpdateTodo_Response, AxiosError<APIError, UpdateTodo_Request>, UpdateTodo_Request>({
    mutationFn: (requestBody) => updateOne(requestBody),
    onSuccess: (response) => {
      goodHint(response);
      queryClient.invalidateQueries({ queryKey: [queryKeys.allTodos] });
    },
    // onError: ({ response }) => {
    //   const error = response?.data;
    //   if (error) badHint(error.title);
    // },
  });
  return mutation;
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();
  const mutation = useMutation<DeleteTodo_Response, AxiosError<APIError, DeleteTodo_Request>, DeleteTodo_Request>({
    mutationFn: (requestBody) => deleteOne(requestBody),
    onSuccess: (response) => {
      goodHint(response);
      queryClient.invalidateQueries({ queryKey: [queryKeys.allTodos] });
    },
    // onError: ({ response }) => {
    //   const error = response?.data;
    //   if (error) badHint(error.title);
    // },
  });
  return mutation;
}
