import { useQuery } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";


export const useGetPipelineMetadata = (id: string | undefined, opened: boolean) => {
  return useQuery({
    queryFn: () => pipelinesApi.getMetadataById(id!),
    queryKey: ['pipelines', 'metadata', id],
    enabled: !!id && opened,
    staleTime: 0
  });
};