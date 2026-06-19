import { Flex } from '@mantine/core';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <Flex justify="center" align="center" mih="100vh" px="md" bg="gray.0">
      <Outlet />
    </Flex>
  );
};

export default AuthLayout;