import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";


export const usePipelineRuns = (id: string, page: number) => {
  return useQuery({
    queryFn: () => pipelinesApi.getRunsById(id, { page, limit: 20 }),
    queryKey: ['pipelines', 'runs', id, page],
    staleTime: 0,
    placeholderData: keepPreviousData,
  });
};