// src/features/task/utils/taskSchema.ts
import * as Yup from 'yup';
import { TaskStatus, TaskPriority } from '../types';

const TaskStatusEnum: TaskStatus[] = ['CREATED', 'ON_GOING', 'COMPLETED', 'PROBLEM'];
const TaskPriorityEnum: TaskPriority[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

const baseTaskSchema = Yup.object().shape({
    title: Yup.string().required('Judul tugas wajib diisi.').max(100, 'Judul maksimal 100 karakter.'),
    assignTo: Yup.string().required('Nama Assignee wajib diisi.'),
    description: Yup.string().required('Deskripsi wajib diisi.'),
    status: Yup.string().oneOf(TaskStatusEnum, 'Status tidak valid.').required('Status wajib diisi.') as Yup.Schema<TaskStatus>,
    priority: Yup.string().oneOf(TaskPriorityEnum, 'Prioritas tidak valid.').required('Prioritas wajib diisi.') as Yup.Schema<TaskPriority>,
    dueDate: Yup.date().required('Batas waktu penyelesaian wajib diisi.').min(new Date(), 'Due date harus di masa depan.'),
    
    problemDesc: Yup.string().nullable().when('status', {
        is: 'PROBLEM',
        then: (schema) => schema.required('Penjelasan masalah wajib diisi jika status PROBLEM.'),
        otherwise: (schema) => schema.notRequired().nullable(),
    }),
});

export const SingleTaskSchema = baseTaskSchema;

export const BatchTaskSchema = Yup.array()
    .of(baseTaskSchema)
    .min(1, 'Array tugas tidak boleh kosong.')
    .required('Payload wajib berupa array tugas.');