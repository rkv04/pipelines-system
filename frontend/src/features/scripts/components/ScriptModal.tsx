import { Modal } from "@mantine/core";
import type { ScriptListItem } from "../types/scripts.types";
import ScriptUpdateForm from "./ScriptUpdateForm";
import ScriptCreateForm from "./ScriptCreateForm";


interface Props {
  opened: boolean;
  onClose: () => void;
  item?: ScriptListItem;
}

const ScriptModal = ({ opened, onClose, item }: Props) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={item ? 'Изменение скрипта' : 'Добавление скрипта'}
      yOffset="15vh"
      overlayProps={{
        backgroundOpacity: 0.45,
        blur: 4,
      }}
    >
      {item
        ? <ScriptUpdateForm onClose={onClose} item={item} />
        : <ScriptCreateForm onClose={onClose} />
      }
    </Modal>
  );
};

export default ScriptModal;