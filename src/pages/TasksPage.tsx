import { Alert, Badge, Button, Card, Container, Group, Loader, NativeSelect, Stack, Text, TextInput, Title } from '@mantine/core';
import { useMemo, useState } from 'react';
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
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const { data: tasks, isLoading, isError, refetch } = useQuery({
        queryKey: ['tasks'],
        queryFn: getTasks,
    });

    const filteredTasks = useMemo(() => {
        if (!tasks) {
            return [];
        }

        return tasks.filter((task) => {
            if (statusFilter !== 'all' && task.status !== statusFilter) {
                return false;
            }

            if (search !== '') {
                const text = search.toLowerCase();
                const inTitle = task.title.toLowerCase().includes(text);
                const inSubject = task.subject.toLowerCase().includes(text);

                if (!inTitle && !inSubject) {
                    return false;
                }
            }

            return true;
        });
    }, [tasks, search, statusFilter]);

    const stats = useMemo(() => {
        if (!tasks) {
            return { total: 0, inProgress: 0, done: 0 };
        }

        let inProgress = 0;
        let done = 0;

        for (const task of tasks) {
            if (task.status === 'in_progress') {
                inProgress++;
            }
            if (task.status === 'done') {
                done++;
            }
        }

        return {
            total: tasks.length,
            inProgress: inProgress,
            done: done,
        };
    }, [tasks]);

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

        <Group gap="xs" mb="md">
            <Badge variant="light" color="gray" size="lg">
                Всего: {stats.total}
            </Badge>
            <Badge variant="light" color="orange" size="lg">
                В работе: {stats.inProgress}
            </Badge>
            <Badge variant="light" color="green" size="lg">
                Сдано: {stats.done}
            </Badge>
        </Group>

        <Group mb="md" align="flex-end">
            <TextInput
                placeholder="Поиск по названию или предмету"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ flex: 1 }}
            />
            <NativeSelect
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                data={[
                    { value: 'all', label: 'Все статусы' },
                    { value: 'todo', label: 'Нужно сделать' },
                    { value: 'in_progress', label: 'В работе' },
                    { value: 'done', label: 'Сдано' },
                ]}
            />
        </Group>

        <Stack gap="sm">
            {filteredTasks.length === 0 && (
                <Text c="dimmed">Задач не найдено</Text>
            )}

            {filteredTasks.map((task) => (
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