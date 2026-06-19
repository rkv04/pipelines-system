import { Modal, Stack, TextInput, Select, Button, Group } from '@mantine/core';
import { useForm } from '@mantine/form';
import type { CredentialFormValues, CredentialListItem } from '../types/credential.types';
import ApiKeyFormFields from './ApiKeyFormFields';
import BasicAuthFormFields from './BasicAuthFormFields';
import BearerTokenFormFields from './BearerTokenFormFields';
import { zodResolver } from '../../../shared/lib/zodResolver';
import { mapFormValuesToDto } from '../lib/map-credential';
import { handleCredentialFormError } from '../lib/errors';
import { useCreateCredential } from '../hooks/useCreateCredential';
import { notify } from '../../../shared/lib/notifications';
import CredentialCreateForm from './CredentialCreateForm';
import CredentialUpdateForm from './CredentialUpdateForm';


interface CredentialModalProps {
  opened: boolean;
  onClose: () => void;
  item?: CredentialListItem;
}

const CredentialModal = ({ opened, onClose, item }: CredentialModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={item ? 'Редактирование учётных данных' : 'Добавление учётных данных'}
      yOffset="15vh"
      overlayProps={{
        backgroundOpacity: 0.45,
        blur: 4,
      }}
    >
      {item
        ? <CredentialUpdateForm onClose={onClose} item={item} />
        : <CredentialCreateForm onClose={onClose} />
      }
    </Modal>
  );
};

export default CredentialModal;