import { z } from 'zod'
import type { Task } from '../types/task'
import { Button, Group, Modal, NativeSelect, Stack, Textarea, TextInput } from '@mantine/core'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'


export type TaskFormData = Omit<Task, 'id'>;

const taskSchema = z.object({
  title: z.string().min(3, 'Название должно быть минимум 3 символа'),
  subject: z.string().min(2, 'Укажи название предмета'),
  deadline: z.string().min(1, 'Выбери дату дедлайна'),
  priority: z.enum(['low', 'medium', 'high'], { message: 'Выбери приоритет' }),
  status: z.enum(['todo', 'in_progress', 'done'], { message: 'Выбери статус' }),
  description: z.string().optional(),
});



interface Props {
  opened: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
  initialTask: Task | null;
}

export function TaskFormModal({ opened, onClose, onSubmit, initialTask }: Props) {
  const { register, handleSubmit, reset, formState } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
  });
  const errors = formState.errors;

  useEffect(() => {
    if (initialTask) {
      reset({
        title: initialTask.title,
        subject: initialTask.subject,
        deadline: initialTask.deadline,
        priority: initialTask.priority,
        status: initialTask.status,
        description: initialTask.description || '',
      });
    } else {
      reset({
        title: '',
        subject: '',
        deadline: '',
        priority: '' as TaskFormData['priority'],
        status: '' as TaskFormData['status'],
        description: '',
      });
    }
  }, [initialTask, opened]);

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={initialTask ? 'Редактировать задачу' : 'Новая задача'}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack gap="sm">
          <TextInput
            label="Название"
            withAsterisk
            {...register('title')}
            error={errors.title?.message}
          />

          <TextInput
            label="Предмет"
            withAsterisk
            {...register('subject')}
            error={errors.subject?.message}
          />

          <TextInput
            label="Дедлайн"
            type="date"
            withAsterisk
            {...register('deadline')}
            error={errors.deadline?.message}
          />

          <NativeSelect
            label="Приоритет"
            withAsterisk
            data={[
              { value: '', label: 'Выберите', disabled: true },
              { value: 'low', label: 'Низкий' },
              { value: 'medium', label: 'Средний' },
              { value: 'high', label: 'Высокий' },
            ]}
            {...register('priority')}
            error={errors.priority?.message}
          />

          <NativeSelect
            label="Статус"
            withAsterisk
            data={[
              { value: '', label: 'Выберите', disabled: true },
              { value: 'todo', label: 'Нужно сделать' },
              { value: 'in_progress', label: 'В работе' },
              { value: 'done', label: 'Сдано' },
            ]}
            {...register('status')}
            error={errors.status?.message}
          />

          <Textarea
            label="Описание"
            {...register('description')}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="subtle" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit">Сохранить</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}


