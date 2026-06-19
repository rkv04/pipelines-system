import {
  Paper,
  Title,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Text,
  Divider,
  Anchor,
} from '@mantine/core';

import { useForm } from '@mantine/form';

import { Link, useNavigate } from 'react-router-dom';
import { useRegister } from '../../hooks/useRegister';
import { getApiErrorMessage } from '../../../../shared/lib/apiErrors';
import { registerSchema } from '../../types/auth.schemas';
import { zodResolver } from '../../../../shared/lib/zodResolver';


const RegisterForm = () => {
  const navigate = useNavigate();
  const { mutate, isPending, error } = useRegister();

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    },
    validate: zodResolver(registerSchema)
  });

  const handleSubmit = (values: typeof form.values) => {
    mutate(values);
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="sm">
        <TextInput label="Имя" {...form.getInputProps('name')} />
        <TextInput label="Email" {...form.getInputProps('email')} />
        <PasswordInput label="Пароль" {...form.getInputProps('password')} />
        <PasswordInput label="Повторите пароль" {...form.getInputProps('confirmPassword')} />

        {error && <Text c="red" size="sm">{getApiErrorMessage(error)}</Text>}

        <Button type="submit" loading={isPending} mt="xs" fullWidth>
          Зарегистрироваться
        </Button>

        <Divider />

        <Text size="sm" ta="center" c="dimmed">
          Уже есть аккаунт?{' '}
          <Anchor component={Link} to="/login">
            Войти
          </Anchor>
        </Text>
      </Stack>
    </form>
  );
}

export default RegisterForm;