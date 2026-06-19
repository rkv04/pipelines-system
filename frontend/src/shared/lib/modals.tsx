import { Text } from "@mantine/core";
import { modals } from "@mantine/modals";


interface Props {
  message: string;
  onConfirm: () => void;
}

export const AppModals = {
  confirmDeleteModal: ({ message, onConfirm }: Props) => {
    modals.openConfirmModal({
      title: 'Подтвердите удаление',
      children: (
        <Text size="sm">{message}</Text>
      ),
      labels: { confirm: 'Удалить', cancel: 'Отмена' },
      confirmProps: { color: 'red' },
      onConfirm: onConfirm,
    });
  },

  confirmCancelModal: ({ message, onConfirm }: Props) => {
    modals.openConfirmModal({
      title: 'Несохраненные изменения',
      size: "md",
      children: <Text size="sm">{message}</Text>,
      labels: {
        confirm: 'Отменить изменения',
        cancel: 'Вернуться'
      },
      confirmProps: { color: 'red' },
      onConfirm: onConfirm,
    });
  }
}