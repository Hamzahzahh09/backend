// src/service/task.service.ts
import axios from 'axios';
import { Task, CreateTaskDto, UpdateTaskDto, FilterState, PaginatedResponse, BatchTaskPayload } from '../features/task/types';

// Use environment variable or default to localhost:3000 (Backend default)
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
});

export const taskService = {        
    getAll: async (params: FilterState): Promise<PaginatedResponse<Task>> => {
        const response = await api.get('/tasks');
        return response.data;
    },

    getById: async (id: string): Promise<Task> => {
        const response = await api.get(`/tasks/${id}`);
        return response.data;
    },

    create: async (data: CreateTaskDto): Promise<Task> => {
        const response = await api.post('/tasks/create', data);
        return response.data;
    },

    createBatch: async (data: BatchTaskPayload): Promise<Task[]> => {
        const response = await api.post('/tasks/create-batch', data); 
        return response.data;
    },

    update: async (id: string, data: UpdateTaskDto): Promise<Task> => {
        const response = await api.patch(`/tasks/update/${id}`, data);
        return response.data;
    },

    delete: async (id: string): Promise<void> => {
        await api.delete(`/tasks/${id}`);
    }
};
