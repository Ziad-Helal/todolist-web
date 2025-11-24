import { type QueryKey, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export default function useQuerySubscribe<TData>(queryKey: QueryKey) {
  const queryClient = useQueryClient();
  const [data, setData] = useState(() => queryClient.getQueryData<TData>(queryKey));

  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().subscribe(({ query }) => {
      if (query) if (JSON.stringify(query.queryKey) === JSON.stringify(queryKey)) setData(queryClient.getQueryData<TData>(queryKey));
    });

    return () => unsubscribe();
  }, [queryClient, queryKey]);

  return data;
}
