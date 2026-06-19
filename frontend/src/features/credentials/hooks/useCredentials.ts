import { useQuery } from "@tanstack/react-query";
import { credentialsApi } from "../api/credential.api";


export const useCredentials = () => {
  return useQuery({
    queryKey: ['credentials', 'list'],
    queryFn: credentialsApi.getShortInfo,
    staleTime: 0
  })
};