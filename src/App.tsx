import { AppShell, Button, Container, Group, Title, UnstyledButton } from '@mantine/core';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TasksPage } from './pages/TasksPage';
import { TaskDetailPage } from './pages/TaskDetailPage';

export default function App() {
  const location = useLocation();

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
            </Group>
          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
}