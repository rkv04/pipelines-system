import { useQuery } from "@tanstack/react-query";
import type { StorageDataQueryParams } from "../types/storage.types";
import { storagesApi } from "../api/storages.api";


export const useGetStorageData = (id: string | undefined, params: StorageDataQueryParams, enabled: boolean) => {
  return useQuery({
    queryFn: () => storagesApi.getStorageDataById(id!, params),
    queryKey: ['storages', 'data', id, params],
    staleTime: 0,
    enabled: enabled && !!id,
  });
};