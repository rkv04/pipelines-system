import { Flex, Paper, Stack, Text, Title } from '@mantine/core';
import RegisterForm from '../../features/auth/components/RegisterForm/RegisterForm';


export const RegisterPage = () => {
  return (
    <Paper shadow="sm" p="xl" radius="md" w={420} withBorder>
      <Stack gap="xs" mb="lg">
        <Title order={2} fw={600}>Регистрация</Title>
        <Text size="sm" c="dimmed">Создайте аккаунт, чтобы начать работу</Text>
      </Stack>
      <RegisterForm />
    </Paper>
  );
};