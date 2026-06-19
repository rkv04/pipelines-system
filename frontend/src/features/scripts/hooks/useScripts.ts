import { useQuery } from "@tanstack/react-query";
import { scriptsApi } from "../api/script.api";


export const useScripts = () => {
  return useQuery({
    queryFn: scriptsApi.getAll,
    queryKey: ['scripts'],
    staleTime: 0
  });
};