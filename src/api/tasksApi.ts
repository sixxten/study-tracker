import axios from 'axios'
import type { Task } from '../types/task'


const api = axios.create(
    {
        baseURL: 'http://localhost:3001'
    }
);


export async function getTasks() {
    const response = await api.get<Task[]>('/tasks');
    return response.data;
}


export async function getTaskById(id: string) {
  const response = await api.get<Task>('/tasks/' + id);
  return response.data;
}

export async function createTask(newTask: Omit<Task, 'id'>) {
  const response = await api.post<Task>('/tasks', newTask);
  return response.data;
}

export async function updateTask(id: string, updatedTask: Partial<Task>) {
  const response = await api.patch<Task>('/tasks/' + id, updatedTask);
  return response.data;
}

export async function deleteTask(id: string) {
  await api.delete('/tasks/' + id);
}