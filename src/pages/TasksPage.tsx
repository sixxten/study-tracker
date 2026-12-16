import { Alert, Badge, Button, Card, Container, Group, Loader, Stack, Text, Title } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getTasks } from '../api/tasksApi';

const priorityLabels = {
  low: { label: 'Низкий', color: 'gray' },
  medium: { label: 'Средний', color: 'yellow' },
  high: { label: 'Высокий', color: 'red' },
};

const statusLabels = {
  todo: { label: 'Нужно сделать', color: 'blue' },
  in_progress: { label: 'В работе', color: 'orange' },
  done: { label: 'Сдано', color: 'green' },
};

export function TasksPage() {
  const { data: tasks, isLoading, isError } = useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  });

  if (isLoading) {
    return (
      <Container size="md" py="xl">
        <Loader />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container size="md" py="xl">
        <Alert color="red">
          Не удалось загрузить задачи
        </Alert>
      </Container>
    );
  }

  return (
    <Container size="md" py="xl">
      <Title order={2} mb="md">
        Мои дедлайны
      </Title>

      <Stack gap="sm">
        {tasks?.map((task) => (
          <Card key={task.id} withBorder padding="md">
            <Group justify="space-between" mb="xs">
              <Title order={4}>{task.title}</Title>
              <Badge color={statusLabels[task.status].color}>
                {statusLabels[task.status].label}
              </Badge>
            </Group>

            <Text size="sm" c="dimmed">
              Предмет: {task.subject}
            </Text>
            <Text size="sm" c="dimmed">
              Дедлайн: {task.deadline}
            </Text>
            <Text size="sm" c="dimmed" mb="sm">
              Приоритет: {priorityLabels[task.priority].label}
            </Text>

            <Button component={Link} to={`/tasks/${task.id}`} variant="light" size="xs">
              Подробнее
            </Button>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}