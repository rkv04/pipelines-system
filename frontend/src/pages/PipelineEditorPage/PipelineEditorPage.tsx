import { useNavigate, useParams } from "react-router-dom";
import ReactFlowCanvas from "../../features/pipelines/editor/components/ReactFlowCanvas";
import { Box, Center, Flex, Loader, Text } from "@mantine/core";
import PipelineEditorToolbar from "../../features/pipelines/editor/components/PipelineEditorToolbar";
import { useCallback, useEffect } from "react";
import { useGetPipeline } from "../../features/pipelines/hooks/useGetPipeline";
import { useReactFlow } from "@xyflow/react";
import NodePalettePanel from "../../features/pipelines/editor/components/NodePalettePanel";
import { usePipelineEditorStore } from "../../features/pipelines/editor/store/pipeline-editor.store";
import { reactFlowToUpdateDto, toReactFlow } from "../../features/pipelines/editor/lib/pipeline.mappers";
import { useUpdatePipeline } from "../../features/pipelines/hooks/useUpdatePipeline";
import { RightPanel } from "../../features/pipelines/editor/components/RightPanel";
import { useRunPipeline } from "../../features/pipelines/hooks/useRunPipeline";
import { AppModals } from "../../shared/lib/modals";
import { validatePipeline } from "../../features/pipelines/lib/validatePipeline";
import { notify } from "../../shared/lib/notifications";


const PipelineEditorPage = () => {
  const navigate = useNavigate();
  const { id: pipelineId } = useParams();

  const setPipelineId = usePipelineEditorStore((s) => s.setPipelineId);
  const pipelineEditorStoreReset = usePipelineEditorStore((s) => s.pipelineEditorStoreReset);
  const isPipelineEmpty = usePipelineEditorStore((s) => s.isPipelineEmpty());

  useEffect(() => {
    if (pipelineId) {
      setPipelineId(pipelineId!);
    }
    return () => {
      pipelineEditorStoreReset();
    };
  }, [pipelineId, pipelineEditorStoreReset]);

  const isEditing = usePipelineEditorStore((s) => s.isEditing);
  const setIsEditing = usePipelineEditorStore((s) => s.setIsEditing);
  const deselectAll = usePipelineEditorStore((s) => s.deselectAll);
  const hasUnsavedChanges = usePipelineEditorStore((s) => s.hasUnsavedChanges);
  const restoreSnapshot = usePipelineEditorStore((s) => s.restoreSnapshot);
  const setRightPanelView = usePipelineEditorStore((s) => s.setRightPanelView);
  const setInitialData = usePipelineEditorStore((s) => s.setInitialData);
  const markNodesAsError = usePipelineEditorStore((s) => s.markNodesAsError);
  const clearNodeErrors = usePipelineEditorStore((s) => s.clearNodeErrors);

  const { fitView } = useReactFlow();

  const { data: pipeline, isLoading, isError } = useGetPipeline(pipelineId!);
  const { mutate: updatePipeline } = useUpdatePipeline();
  const { mutate: runPipeline } = useRunPipeline();

  useEffect(() => {
    if (pipeline) {
      const { nodes, edges } = toReactFlow(pipeline);
      setInitialData(nodes, edges);
      if (nodes.length > 0) {
        requestAnimationFrame(() => {
          fitView({ padding: 0.2, maxZoom: 1 });
        });
      }
    }
  }, [pipeline]);

  const onBackHandle = useCallback(() => {
    if (hasUnsavedChanges()) {
      AppModals.confirmCancelModal({
        message: 'Есть несохранённые изменения. Отменить редактирование?',
        onConfirm: () => navigate('/')
      })
    }
    else {
      navigate('/');
    }
  }, []);

  const onEditHandle = useCallback(() => {
    setIsEditing(true);
  }, [setIsEditing]);

  const onSaveHandle = useCallback(() => {
    const { nodes, edges } = usePipelineEditorStore.getState();
    const { invalidConfigNodeIds, disconnectedNodeIds, graphErrors } = validatePipeline(nodes, edges);

    const allInvalidNodeIds = [...invalidConfigNodeIds, ...disconnectedNodeIds];
    if (allInvalidNodeIds.length > 0) {
      markNodesAsError(allInvalidNodeIds);
    }

    const allErrors = [
      ...graphErrors,
      ...(invalidConfigNodeIds.length > 0 ? ['Заполните все обязательные поля в узлах'] : [])
    ];

    if (allErrors.length > 0) {
      notify.error(allErrors.join('\n'));
      return;
    }

    const updatePipelineDto = reactFlowToUpdateDto(nodes, edges);
    updatePipeline({ id: pipelineId!, data: updatePipelineDto });

    setIsEditing(false);
    deselectAll();
    setRightPanelView(null);
    clearNodeErrors();
  }, [pipelineId, updatePipeline, setIsEditing]);

  const onCancelHandle = useCallback(() => {
    if (hasUnsavedChanges()) {
      AppModals.confirmCancelModal({
        message: 'Есть несохранённые изменения. Отменить редактирование?',
        onConfirm: () => {
          restoreSnapshot();
          setRightPanelView(null);
        }
      })
    }
    else {
      restoreSnapshot();
      setRightPanelView(null);
    }
  }, [hasUnsavedChanges, restoreSnapshot, setRightPanelView]);

  const onRunHandle = useCallback(() => {
    runPipeline(pipelineId!);
  }, []);

  const onShowLogsHandle = useCallback(() => {
    setRightPanelView('logs');
  }, []);

  return (
    <Flex direction="column" h="100vh">
      <PipelineEditorToolbar
        pipelineName={pipeline?.pipelineInfo.name ?? '...'}
        isEditing={isEditing}
        isValid={!isPipelineEmpty}
        onBack={onBackHandle}
        onEdit={onEditHandle}
        onSave={onSaveHandle}
        onCancel={onCancelHandle}
        onRun={onRunHandle}
        onShowLogs={onShowLogsHandle}
      />

      <Box style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        {isLoading ? (
          <Center h="100%">
            <Loader type="dots" />
          </Center>
        ) : isError ? (
          <Center h="100%">
            <Text c="red">Ошибка загрузки конвейера</Text>
          </Center>
        ) : (
          <>
            <ReactFlowCanvas />
            {isEditing && <NodePalettePanel />}
            <RightPanel />
          </>
        )}
      </Box>
    </Flex>
  );
};

export default PipelineEditorPage;