import { Modal } from "@mantine/core";
import type { PipelineListItem } from "../types/pipeline.types";
import PipelineForm from "./PipelineForm";


interface Props {
  opened: boolean;
  onClose: () => void;
  item?: PipelineListItem;
}

const PipelineModal = ({ opened, onClose, item }: Props) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={item ? 'Изменение информации о конвейере' : 'Создание конвейера'}
      yOffset="15vh"
      overlayProps={{
        backgroundOpacity: 0.45,
        blur: 4,
      }}
    >
      <PipelineForm
        onClose={onClose}
        opened={opened}
        item={item}
      />
    </Modal>
  );
};

export default PipelineModal;