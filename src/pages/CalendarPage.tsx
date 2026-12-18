import { useState } from 'react';
import { Alert, Badge, Button, Card, Container, Group, Indicator, Loader, Stack, Text, Title } from '@mantine/core';
import { Calendar } from '@mantine/dates';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import 'dayjs/locale/ru';
import { getTasks } from '../api/tasksApi';

const statusLabels = {
  todo: { label: 'Нужно сделать', color: 'blue' },
  in_progress: { label: 'В работе', color: 'orange' },
  done: { label: 'Сдано', color: 'green' },
};

export function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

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
        <Alert color="red">Не удалось загрузить задачи</Alert>
      </Container>
    );
  }

  const allTasks = tasks || [];

  const tasksForDay = allTasks.filter((task) => task.deadline === selectedDate);

  return (
    <Container size="md" py="xl">
      <Title order={2} mb="lg">
        Календарь дедлайнов
      </Title>

      <Group align="flex-start" gap="xl">
        <Card withBorder shadow="xs" padding="md" radius="md">
          <Calendar
            locale="ru"
            getDayProps={(date) => ({
              selected: selectedDate === date,
              onClick: () => setSelectedDate(date),
            })}
            renderDay={(date) => {
              const dayNumber = Number(date.split('-')[2]);
              const dayTasks = allTasks.filter((task) => task.deadline === date);
              const hasTasks = dayTasks.length > 0;
              const allDone = hasTasks && dayTasks.every((task) => task.status === 'done');

              return (
                <Indicator
                  size={6}
                  color={allDone ? 'green' : 'red'}
                  offset={-2}
                  disabled={!hasTasks}
                >
                  <div>{dayNumber}</div>
                </Indicator>
              );
            }}
          />
        </Card>

        <div style={{ flex: 1, minWidth: 260 }}>
          <Title order={4} mb="md">
            {selectedDate ? `Дедлайны на ${selectedDate}` : 'Выбери дату в календаре'}
          </Title>

          {selectedDate && tasksForDay.length === 0 && (
            <Text c="dimmed">На этот день дедлайнов нет.</Text>
          )}

          <Stack gap="sm">
            {tasksForDay.map((task) => (
              <Card key={task.id} withBorder shadow="xs" padding="md" radius="md">
                <Group justify="space-between" mb="xs">
                  <Text fw={600}>{task.title}</Text>
                  <Badge color={statusLabels[task.status].color}>
                    {statusLabels[task.status].label}
                  </Badge>
                </Group>
                <Text size="sm" c="dimmed" mb="sm">
                  Предмет: {task.subject}
                </Text>
                <Group>
                  <Button component={Link} to={`/tasks/${task.id}`} variant="light" size="xs">
                    Подробнее
                  </Button>
                </Group>
              </Card>
            ))}
          </Stack>
        </div>
      </Group>
    </Container>
  );
}
