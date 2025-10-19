import axios from 'axios'
import type { Task } from '../Interfaces/Task';

const tasksApi = axios.create({
    baseURL: 'http://localhost:8000/tasks/api/v1/tasks/'
})

type TaskDTO = Omit<Task, "id">;

export const getAllTasks = () => tasksApi.get<Task[]>("/");
export const getTask = (id: number) => tasksApi.get(`/${id}/`);
export const createTasks = (task: TaskDTO) => tasksApi.post<Task>("/", task);
export const updateTask = (id: number, task: TaskDTO) => tasksApi.put(`/${id}/`, task);
export const deleteTask = (id: number) => tasksApi.delete(`/${id}/`);