// src/features/task/types/index.ts

export type TaskStatus = 'CREATED' | 'ON_GOING' | 'COMPLETED' | 'PROBLEM';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Task {
    id: string;
    title: string;
    assign_to: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    due_date: string;
    problem_desc?: string | null;
    created_at: string;
    updated_at: string;
}

export interface CreateTaskDto {
    title: string;
    assign_to: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    due_date: string;
    problem_desc?: string | null;
}

export interface UpdateTaskDto extends Partial(CreateTaskDto) {}

export interface FilterState {
    page: number;
    limit: number;
    search?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        totalItems: number;
        itemCount: number;
        itemsPerPage: number;
        totalPages: number;
        currentPage: number;
    }
}

// Payload for Form (Frontend specific if needed, but keeping it close to DTO is better)
export type SingleTaskPayload = CreateTaskDto;
export type BatchTaskPayload = CreateTaskDto[];