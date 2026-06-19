import { useQuery } from "@tanstack/react-query";
import { credentialsApi } from "../api/credential.api";


export const useGetCredential = (id: string) => {
  return useQuery({
    queryKey: ['credentials', id],
    queryFn: () => credentialsApi.getById(id),
    staleTime: 0
  });
};