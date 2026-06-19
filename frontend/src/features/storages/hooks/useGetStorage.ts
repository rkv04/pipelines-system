import { useQuery } from "@tanstack/react-query";
import { storagesApi } from "../api/storages.api";


export const useGetStorage = (id: string) => {
  return useQuery({
    queryKey: ['storages', id],
    queryFn: () => storagesApi.getById(id),
    staleTime: 0
  });
};