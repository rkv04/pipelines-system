import { useQuery } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";


export const useGetPipeline = (id: string) => {
  return useQuery({
    queryFn: () => pipelinesApi.getById(id),
    queryKey: ['pipelines', 'graph', id],
    staleTime: 0
  })
};