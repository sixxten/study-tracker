import { Container, Title, Text } from '@mantine/core';

export function TasksPage() {
  return (
    <Container size="md" py="xl">
      <Title order={2} mb="sm">
        Мои дедлайны
      </Title>
      <Text c="dimmed">Задачи</Text>
    </Container>
  );
}