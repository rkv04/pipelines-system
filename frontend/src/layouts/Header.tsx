import { Group, Title, Button } from "@mantine/core";
import { Link, useLocation } from "react-router-dom";
import LogoutButton from "../features/auth/components/LogoutButton/LogoutButton";

const NAV_ITEMS = [
  { label: "Конвейеры", path: "/" },
  { label: "Хранилища", path: "/storages" },
  { label: "Учётные данные", path: "/credentials" },
  { label: "Скрипты", path: "/scripts" },
];

const Header = () => {
  const location = useLocation();

  return (
    <Group h="100%" px="md" justify="space-between">
      <Title order={2} c="white">
        Система конвейеров задач
      </Title>

      <Group gap="sm">
        {NAV_ITEMS.map((item) => (
          <Button
            key={item.path}
            component={Link}
            to={item.path}
            variant={location.pathname === item.path ? "white" : "subtle"}
            c={location.pathname === item.path ? "dark" : "white"}
          >
            {item.label}
          </Button>
        ))}

        <LogoutButton />
      </Group>
    </Group>
  );
};

export default Header;