import {
  TextInput,
  PasswordInput,
  Button,
  Text,
  Anchor,
  Stack,
  Divider
} from '@mantine/core';

import { useLogin } from '../../hooks/useLogin';
import { useForm } from '@mantine/form';
import { getApiErrorMessage } from '../../../../shared/lib/apiErrors';
import { Link } from 'react-router-dom';
import { zodResolver } from '../../../../shared/lib/zodResolver';
import { loginSchema } from '../../types/auth.schemas';


export const LoginForm = () => {

  const { mutate, isPending, error } = useLogin();

  const form = useForm({
    initialValues: {
      email: '',
      password: ''
    },
    validate: zodResolver(loginSchema)
  });

  const handleSubmit = (values: typeof form.values) => {
    mutate(values);
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="sm">
        <TextInput label="Email" placeholder="you@example.com" {...form.getInputProps('email')} />
        <PasswordInput label="Пароль" placeholder="••••••••" {...form.getInputProps('password')} />

        {error && <Text c="red" size="sm">{getApiErrorMessage(error)}</Text>}

        <Button type="submit" loading={isPending} loaderProps={{ type: 'dots' }} mt="xs" fullWidth>
          Войти
        </Button>

        <Divider />

        <Text size="sm" ta="center" c="dimmed">
          Нет аккаунта?{' '}
          <Anchor component={Link} to="/register">
            Зарегистрироваться
          </Anchor>
        </Text>
      </Stack>
    </form>
  );
};

export default LoginForm;