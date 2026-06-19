import { useQuery } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";


export const usePipelines = () => {
  return useQuery({
    queryFn: pipelinesApi.getAll,
    queryKey: ['pipelines'],
    staleTime: 0
  })
};