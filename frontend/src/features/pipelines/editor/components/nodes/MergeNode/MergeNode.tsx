import { Handle, Position, type NodeProps } from "@xyflow/react";
import React, { Fragment, useEffect } from "react";
import { NodeWrapper } from "../Base/NodeWrapper";
import { IconGitMerge, IconMinus, IconPlus } from "@tabler/icons-react";
import { ActionIcon, Stack, Text } from "@mantine/core";
import type { MergeNodeConfig } from "./merge-node.schema";
import { usePipelineEditorStore } from "../../../store/pipeline-editor.store";


export const MergeNode = React.memo(({ id, selected, data }: NodeProps) => {
  const updateNodeConfig = usePipelineEditorStore(s => s.updateNodeConfig);
  const isEditing = usePipelineEditorStore(s => s.isEditing);

  const rawCount = (data.config as MergeNodeConfig | undefined)?.inputCount;
  const count = Math.max(rawCount ?? 2, 2);
  const height = Math.max(64, count * 28 + 16);

  useEffect(() => {
    if (rawCount === undefined) {
      updateNodeConfig(id, { inputCount: 2 });
    }
  }, [id, rawCount, updateNodeConfig]);

  const increment = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateNodeConfig(id, { inputCount: count + 1 });
  };

  const decrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (count > 2) updateNodeConfig(id, { inputCount: count - 1 });
  };

  return (
    <NodeWrapper selected={selected} isError={!!data.isError} width={140} height={height}>
      {Array.from({ length: count }, (_, index) => (
        <Fragment key={index}>
          <Handle
            type="target"
            position={Position.Left}
            id={`in_${index + 1}`}
            style={{ top: `${((index + 1) / (count + 1)) * 100}%` }}
          />
        </Fragment>
      ))}

      <IconGitMerge size={14} color="var(--mantine-color-dimmed)" />
      <Text size="xs" fw={500}>Merge</Text>

      {isEditing && (
        <Stack gap={2} style={{ position: 'absolute', bottom: 4, right: 4 }}>
          <ActionIcon size={14} variant="subtle" onClick={increment}>
            <IconPlus size={10} />
          </ActionIcon>
          <ActionIcon size={14} variant="subtle" onClick={decrement} disabled={count <= 2}>
            <IconMinus size={10} />
          </ActionIcon>
        </Stack>
      )}
      <Handle type="source" position={Position.Right} id="data" />
    </NodeWrapper>
  );
});