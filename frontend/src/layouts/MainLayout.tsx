import { AppShell, Group, Title, Text, Button } from "@mantine/core";
import { Outlet } from "react-router-dom";
import Header from "./Header";

const MainLayout = () => {
  return (
    <AppShell
      header={{ height: 60 }}
      padding="md"
      styles={{
        header: {
          backgroundColor: 'var(--mantine-color-dark-6)',
          borderBottom: 'none',
        },
      }}
    >
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default MainLayout;