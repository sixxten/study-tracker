import { Button, Card, Container, SimpleGrid, Text, Title } from '@mantine/core';
import { IconChecklist, IconClock, IconFilter } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import './HomePage.css';

export function HomePage() {
  return (
    <Container size="md" py="xl">
      <div className="home-hero">
        <Title order={1} mb="sm">
          StudyTracker
        </Title>
        <Text size="lg" mb="lg">
          Трекер учебных дедлайнов: лабораторные, домашки и проекты в одном месте.
        </Text>
        <Button component={Link} to="/tasks" size="md" variant="white" color="blue">
          Перейти к дедлайнам
        </Button>
      </div>

      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        <Card withBorder padding="lg" radius="md" className="feature-card">
          <IconChecklist size={28} color="#228be6" />
          <Title order={4} mt="sm" mb="xs">
            Учёт задач
          </Title>
          <Text size="sm" c="dimmed">
            Создавай, редактируй и удаляй учебные задания с валидацией формы.
          </Text>
        </Card>

        <Card withBorder padding="lg" radius="md" className="feature-card">
          <IconClock size={28} color="#fd7e14" />
          <Title order={4} mt="sm" mb="xs">
            Контроль сроков
          </Title>
          <Text size="sm" c="dimmed">
            Выставляй дедлайны, приоритеты и отслеживай статусы выполнения.
          </Text>
        </Card>

        <Card withBorder padding="lg" radius="md" className="feature-card">
          <IconFilter size={28} color="#40c057" />
          <Title order={4} mt="sm" mb="xs">
            Поиск и статистика
          </Title>
          <Text size="sm" c="dimmed">
            Быстро находи нужный предмет, фильтруй по статусу и смотри прогресс.
          </Text>
        </Card>
      </SimpleGrid>
    </Container>
  );
}
