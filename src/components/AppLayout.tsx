import { AppShell, Group, Title, Burger, NavLink, Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  IconHome,
  IconNotebook,
  IconChartLine,
  IconTrophy,
  IconSettings,
} from "@tabler/icons-react";

const NAV = [
  { to: "/", label: "Dashboard", icon: IconHome },
  { to: "/log", label: "Log", icon: IconNotebook },
  { to: "/stats", label: "Stats", icon: IconChartLine },
  { to: "/milestones", label: "Jalons", icon: IconTrophy },
  { to: "/settings", label: "Réglages", icon: IconSettings },
];

export function AppLayout() {
  const [opened, { toggle, close }] = useDisclosure();
  const location = useLocation();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 240,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
            <Title order={3}>
              Taffstop <Box component="span" c="dimmed" fz="sm">Stack</Box>
            </Title>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              component={Link}
              to={item.to}
              label={item.label}
              leftSection={<Icon size={18} />}
              active={active}
              variant="filled"
              onClick={close}
            />
          );
        })}
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
