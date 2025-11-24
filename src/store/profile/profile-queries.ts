import { queryKeys } from "@/store";
import type { APIError } from "@/types/api-globals";
import type { User } from "@/types/entities";
import { useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { getProfile } from "./profile-api";

export function useGetProfile() {
  const query = useQuery<User, AxiosError<APIError, void>, User>({
    queryKey: [queryKeys.user],
    queryFn: getProfile,
  });

  // useEffect(() => {
  //   query.error && hintError(query.error);
  // }, [query.error]);

  return query;
}
