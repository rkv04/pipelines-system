import { Flex, Paper, Stack, Text, Title } from '@mantine/core';
import LoginForm from '../../features/auth/components/LoginForm/LoginForm';


export const LoginPage = () => {
  return (
    <Paper shadow="sm" p="xl" radius="md" w={420} withBorder>
      <Stack gap="xs" mb="lg">
        <Title order={2} fw={600}>Войти</Title>
        <Text size="sm" c="dimmed">Введите свои данные для входа</Text>
      </Stack>
      <LoginForm />
    </Paper>
  );
};

export default LoginPage;