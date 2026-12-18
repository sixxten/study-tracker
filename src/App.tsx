import { ActionIcon, AppShell, Button, Container, Group, Title, UnstyledButton, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import { IconMoon, IconSun } from '@tabler/icons-react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TasksPage } from './pages/TasksPage';
import { TaskDetailPage } from './pages/TaskDetailPage';
import { CalendarPage } from './pages/CalendarPage';

export default function App() {
  const location = useLocation();
  const { setColorScheme } = useMantineColorScheme();
  const colorScheme = useComputedColorScheme('light');

  function toggleTheme() {
    if (colorScheme === 'dark') {
      setColorScheme('light');
    } else {
      setColorScheme('dark');
    }
  }

  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Container size="md" h="100%">
          <Group h="100%" justify="space-between">
            <UnstyledButton component={Link} to="/">
              <Title order={3}>StudyTracker</Title>
            </UnstyledButton>
            
            <Group gap="xs">
              <Button
                component={Link}
                to="/tasks"
                variant={location.pathname.startsWith('/tasks') ? 'filled' : 'subtle'}
              >
                Дедлайны
              </Button>
              <Button
                component={Link}
                to="/calendar"
                variant={location.pathname === '/calendar' ? 'filled' : 'subtle'}
              >
                Календарь
              </Button>
              <ActionIcon variant="default" size="lg" onClick={toggleTheme}>
                {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
              </ActionIcon>
            </Group>
          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
}