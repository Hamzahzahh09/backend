// src/app/features/task/components/TaskFilterControls.tsx
import React from 'react';
import { FilterState, TaskPriority, TaskStatus } from '../types/index';

const TaskStatusEnum: TaskStatus[] = ['CREATED', 'ON_GOING', 'COMPLETED', 'PROBLEM'];
const TaskPriorityEnum: TaskPriority[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

interface Props {
    filters: FilterState;
    onFilterChange: (filters: Partial<FilterState>) => void;
    onCreateClick: () => void;
}

const TaskFilterControls: React.FC<Props> = ({ filters, onFilterChange, onCreateClick }) => {
    // Component state for local inputs if needed, or direct control
    // Wireframe implies "Submit" button triggers the filter? 
    // For now we keep it reactive but organize layout as requested.

    return (
        <div className="flex flex-col xl:flex-row gap-4 mb-8 items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            {/* Search */}
            <div className="flex-1 w-full">
                <input 
                    type="text" 
                    placeholder="Cari ..." 
                    className="w-full border border-gray-300 px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-400"
                    value={filters.search || ''}
                    onChange={(e) => onFilterChange({ search: e.target.value, page: 1 })}
                />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 justify-center w-full xl:w-auto">
                {/* Filter by Assign (Placeholder input as wireframe suggests button/input look) */}
                <select className="border border-gray-300 px-4 py-2 rounded-full bg-white text-gray-700 text-sm focus:outline-none hover:bg-gray-50">
                     <option value="">Filter by Assign</option>
                     {/* Dynamic assignees not yet implemented, placeholder */}
                </select>

                <select 
                    className="border border-gray-300 px-4 py-2 rounded-full bg-white text-gray-700 text-sm focus:outline-none hover:bg-gray-50"
                    value={filters.status || ''}
                    onChange={(e) => onFilterChange({ status: e.target.value as TaskStatus || undefined, page: 1 })}
                >
                    <option value="">Filter By Status</option>
                    {TaskStatusEnum.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>

                <select 
                    className="border border-gray-300 px-4 py-2 rounded-full bg-white text-gray-700 text-sm focus:outline-none hover:bg-gray-50"
                    value={filters.priority || ''}
                    onChange={(e) => onFilterChange({ priority: e.target.value as TaskPriority || undefined, page: 1 })}
                >
                    <option value="">Filter By Priority</option>
                    {TaskPriorityEnum.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
            </div>

            {/* Actions */}
            <div className="flex gap-2 w-full xl:w-auto justify-end">
                <button className="px-6 py-2 border border-gray-300 rounded-full font-medium hover:bg-gray-50 text-gray-700 transition-colors">
                    Submit
                </button>
                <button 
                    onClick={onCreateClick}
                    className="px-6 py-2 border border-black bg-white rounded-full font-medium hover:bg-gray-50 text-black transition-colors"
                >
                    Create
                </button>
            </div>
        </div>
    );
};

export default TaskFilterControls;
