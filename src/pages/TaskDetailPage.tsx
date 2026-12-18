import { Alert, Badge, Button, Card, Container, Divider, Group, Loader, Text, Title } from '@mantine/core';
import { IconBook, IconCalendar } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { getTaskById } from '../api/tasksApi';

const priorityLabels = {
  low: { label: 'Низкий приоритет', color: 'gray' },
  medium: { label: 'Средний приоритет', color: 'yellow' },
  high: { label: 'Высокий приоритет', color: 'red' },
};

const statusLabels = {
  todo: { label: 'Нужно сделать', color: 'blue' },
  in_progress: { label: 'В работе', color: 'orange' },
  done: { label: 'Сдано', color: 'green' },
};

export function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: task, isLoading, isError } = useQuery({
    queryKey: ['task', id],
    queryFn: () => getTaskById(id!),
    enabled: Boolean(id),
  });

  if (isLoading) {
    return (
      <Container size="md" py="xl">
        <Loader />
      </Container>
    );
  }

  if (isError || !task) {
    return (
      <Container size="md" py="xl">
        <Button variant="subtle" mb="md" onClick={() => navigate('/tasks')}>
          ← Назад к списку
        </Button>
        <Alert color="red">Задача не найдена</Alert>
      </Container>
    );
  }

  return (
    <Container size="md" py="xl">
      <Button variant="subtle" mb="md" onClick={() => navigate('/tasks')}>
        ← Назад к списку
      </Button>

      <Card withBorder shadow="sm" padding="xl" radius="md">
        <Group justify="space-between" align="flex-start" mb="md">
          <Title order={2}>{task.title}</Title>
          <Group gap="xs">
            <Badge color={priorityLabels[task.priority].color} variant="light" size="md">
              {priorityLabels[task.priority].label}
            </Badge>
            <Badge color={statusLabels[task.status].color} size="md">
              {statusLabels[task.status].label}
            </Badge>
          </Group>
        </Group>

        <Group gap="lg" mb="md">
          <Group gap={6}>
            <IconBook size={16} color="gray" />
            <Text size="sm" c="dimmed">
              {task.subject}
            </Text>
          </Group>
          <Group gap={6}>
            <IconCalendar size={16} color="gray" />
            <Text size="sm" c="dimmed">
              Дедлайн: {task.deadline}
            </Text>
          </Group>
        </Group>

        <Divider my="md" />

        <Text size="sm" fw={600} c="dimmed" mb="xs">
          Описание
        </Text>
        <Text>{task.description || 'Описание не добавлено.'}</Text>
      </Card>
    </Container>
  );
}
