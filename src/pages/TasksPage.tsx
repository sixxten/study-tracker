import { Alert, Badge, Button, Card, Container, Group, Loader, Stack, Text, Title } from '@mantine/core';
import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import type { Task } from '../types/task'
import { createTask, deleteTask, getTasks, updateTask } from '../api/tasksApi'
import type { TaskFormData } from '../components/TaskFormModal'
import { TaskFormModal } from '../components/TaskFormModal'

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
    
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const { data: tasks, isLoading, isError, refetch } = useQuery({
        queryKey: ['tasks'],
        queryFn: getTasks,
    });

    const createMutation = useMutation({
        mutationFn: createTask,
        onSuccess: () => {
            refetch();
            setModalOpen(false);
        },
    });

    const updateMutation = useMutation({
        mutationFn: (item: { id: string; data: TaskFormData }) => updateTask(item.id, item.data),
        onSuccess: () => {
            refetch();
            setModalOpen(false);
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteTask,
        onSuccess: () => {
            refetch();
        },
    });

    function handleOpenCreate() {
        setEditingTask(null);
        setModalOpen(true);
    }

    function handleOpenEdit(task: Task) {
        setEditingTask(task);
        setModalOpen(true);
    }

    function handleFormSubmit(data: TaskFormData) {
        if (editingTask) {
            updateMutation.mutate({ id: editingTask.id, data });
        } else {
            createMutation.mutate(data);
        }
    }

    function handleDelete(id: string) {
        if (window.confirm('Удалить эту задачу?')) {
        deleteMutation.mutate(id);
        }
    }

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
        <Group justify="space-between" mb="md">
            <Title order={2}>Мои дедлайны</Title>
            <Button onClick={handleOpenCreate}>+ Добавить задачу</Button>
        </Group>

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

                <Group gap="xs">
                <Button component={Link} to={`/tasks/${task.id}`} variant="light" size="xs">
                    Подробнее
                </Button>
                <Button variant="default" size="xs" onClick={() => handleOpenEdit(task)}>
                    Редактировать
                </Button>
                <Button color="red" variant="light" size="xs" onClick={() => handleDelete(task.id)}>
                    Удалить
                </Button>
                </Group>
            </Card>
            ))}
        </Stack>
        <TaskFormModal
            opened={modalOpen}
            onClose={() => setModalOpen(false)}
            onSubmit={handleFormSubmit}
            initialTask={editingTask}
        />
        </Container>
    );
}