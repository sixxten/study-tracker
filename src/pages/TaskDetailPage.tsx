import { Alert, Button, Card, Container, Loader, Text, Title } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { getTaskById } from '../api/tasksApi';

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

      <Card withBorder padding="lg">
        <Title order={2} mb="sm">
          {task.title}
        </Title>
        <Text size="sm" c="dimmed" mb="xs">
          Предмет: {task.subject}
        </Text>
        <Text size="sm" c="dimmed" mb="xs">
          Дедлайн: {task.deadline}
        </Text>
        <Text size="sm" c="dimmed" mb="md">
          Приоритет: {task.priority} | Статус: {task.status}
        </Text>
        <Text>{task.description || 'Описание не добавлено.'}</Text>
      </Card>
    </Container>
  );
}