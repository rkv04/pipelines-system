import { Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";

const renderMessage = (message: string) => {
  const lines = message.split('\n');
  if (lines.length <= 1) return message;

  return (
    <Stack gap={4}>
      {lines.map((line, i) => (
        <Text key={i} size="sm">{line}</Text>
      ))}
    </Stack>
  );
};

export const notify = {
  show: (opts: { 
    message: string; 
    title?: string; 
    color: string; 
    id: string; 
    autoClose: number 
  }) => {
    notifications.clean();
    
    notifications.show({
      id: opts.id,
      title: opts.title ?? 'Pipeline System',
      message: renderMessage(opts.message),
      color: opts.color,
      position: 'top-center',
      autoClose: opts.autoClose,
      withCloseButton: true,
    });
  },

  error: (message: string, title?: string) => 
    notify.show({ message, title, color: 'red', id: 'global-error', autoClose: 5000 }),

  success: (message: string, title?: string) => 
    notify.show({ message, title, color: 'green', id: 'global-success', autoClose: 3000 }),

  warn: (message: string, title?: string) => 
    notify.show({ message, title, color: 'yellow', id: 'global-warning', autoClose: 5000 }),

  clear: () => notifications.clean(),
};