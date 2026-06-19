import { useQuery } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";


export const useGetNodeErrors = (pipelineId: string, runId: string) => {
  return useQuery({
    queryFn: () => pipelinesApi.getNodeErrorsByRunId(pipelineId, runId),
    queryKey: [pipelineId, runId],
    staleTime: 0
  });
};