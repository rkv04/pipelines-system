import { useQuery } from "@tanstack/react-query";
import { storagesApi } from "../api/storages.api";


export const useStorages = () => {
  return useQuery({
    queryFn: storagesApi.getAll,
    queryKey: ['storages'],
    staleTime: 0
  });
};