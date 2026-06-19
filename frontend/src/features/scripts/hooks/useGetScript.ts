import { useQuery } from "@tanstack/react-query";
import { scriptsApi } from "../api/script.api";


export const useGetScript = (id: string) => {
    return useQuery({
    queryKey: ['scripts', id],
    queryFn: () => scriptsApi.getById(id),
    staleTime: 0
  });
};