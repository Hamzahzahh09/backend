/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/page.tsx
'use client';
import { useState, useMemo } from "react";
import { FilterState, Task, SingleTaskPayload, BatchTaskPayload, CreateTaskDto, TaskStatus } from "./features/task/types/index"; 
import TaskFormModal from "./features/task/components/TaskFormModal"; 
import PaginationControls from "./features/task/components/PaginationControls";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { taskService } from "./service/task.service"; 
import TaskFilterControls from "./features/task/components/TaskFilterControls";
import TaskCard from "./features/task/components/TaskCard";


const TaskListPage: React.FC = () => {
    const queryClient = useQueryClient();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [activeTask, setActiveTask] = useState<Task | null>(null); 
    const [filters, setFilters] = useState<FilterState>({ page: 1, limit: 10 }); 

    // Fetching
    const { data } = useQuery({ 
        queryKey: ['tasks', filters], 
        queryFn: () => taskService.getAll(filters) 
    });

    const tasks = data?.data || [];
    const meta = data?.meta || { totalItems: 0, totalPages: 1 };

    // Group tasks by status for Kanban Board
    const kanbanColumns = useMemo(() => {
        const columns: Record<TaskStatus, Task[]> = {
            'CREATED': [],
            'ON_GOING': [],
            'COMPLETED': [],
            'PROBLEM': []
        };
        tasks.forEach(task => {
            if (columns[task.status]) {
                columns[task.status].push(task);
            }
        });
        return columns;
    }, [tasks]);

    const formMutation = useMutation({
        mutationFn: async ({ payload, isBatch }: { payload: SingleTaskPayload | BatchTaskPayload, isBatch: boolean }) => {
            if (isBatch) {
               return await taskService.createBatch(payload as BatchTaskPayload);
            } else {
                const singlePayload = payload as CreateTaskDto;
                if (activeTask) {
                     return await taskService.update(activeTask.id, singlePayload);
                } else {
                     return await taskService.create(singlePayload);
                }
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            setIsFormOpen(false);
            setActiveTask(null);
        },
        onError: (err) => {
            console.error(err);
            alert('Gagal menyimpan data.');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
             await taskService.delete(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            setIsFormOpen(false);
            setActiveTask(null);
        },
        onError: (err) => {
             console.error(err);
             alert('Gagal menghapus task.');
        }
    });

    const handleEdit = (task: Task) => { setActiveTask(task); setIsFormOpen(true); };
    const handleDelete = () => { 
        if(activeTask && confirm(`Yakin hapus task "${activeTask.title}"?`)) {
            deleteMutation.mutate(activeTask.id);
        }
    };
    const handleCreateClick = () => { setActiveTask(null); setIsFormOpen(true); };

    return (
        <div className="container mx-auto p-4 md:p-8 font-sans">
            {/* Header Title */}
            <div className="border border-gray-300 rounded-xl p-4 mb-6 text-center shadow-sm bg-white">
                <h1 className="text-xl font-medium text-gray-700 tracking-wide uppercase">
                    Task Pro
                </h1>
            </div>

            {/* Filter & Controls */}
            <TaskFilterControls 
                filters={filters} 
                onFilterChange={(f: Partial<FilterState>) => setFilters(prev => ({ ...prev, ...f }))} 
                onCreateClick={handleCreateClick}
            />

            {/* Kanban Board Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Columns */}
                {(['CREATED', 'ON_GOING', 'COMPLETED', 'PROBLEM'] as TaskStatus[]).map(status => (
                    <div key={status} className="flex flex-col h-full border border-gray-300 rounded-xl p-4 bg-white shadow-sm min-h-[400px]">
                        <h2 className="text-lg font-medium text-gray-700 mb-4 capitalize border-b border-gray-200 pb-2">
                             {status.replace('_', ' ').toLowerCase()}
                        </h2>
                        
                        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
                            {kanbanColumns[status].map(task => (
                                <TaskCard key={task.id} task={task} onClick={handleEdit} />
                            ))}
                            {kanbanColumns[status].length === 0 && (
                                <div className="text-center text-gray-400 text-sm py-4 italic">Empty</div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer / Pagination */}
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-300 shadow-sm">
                <div className="border border-black px-4 py-1 rounded-full text-sm font-medium">
                    {meta.totalItems}
                </div>
                
                <PaginationControls 
                    page={filters.page} 
                    totalPages={meta.totalPages} 
                    onPageChange={(p: number) => setFilters(prev => ({...prev, page: p}))} 
                />
            </div>

            <TaskFormModal
                isOpen={isFormOpen} 
                onClose={() => setIsFormOpen(false)}
                isUpdate={!!activeTask}
                isSubmitting={formMutation.isPending}
                onDelete={handleDelete}
                initialValues={activeTask ? { 
                    ...activeTask, 
                    due_date: activeTask.due_date ? new Date(activeTask.due_date).toISOString().slice(0, 10) : '' 
                } : {
                    title: '', assign_to: '', description: '', status: 'CREATED', priority: 'LOW', due_date: '', problem_desc: null
                }}
                onSubmit={(values: SingleTaskPayload | BatchTaskPayload, isBatch: boolean) => {
                    formMutation.mutate({ payload: values, isBatch });
                }}
            />
        </div>
    );
};

export default TaskListPage;