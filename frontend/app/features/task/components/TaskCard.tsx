// src/app/features/task/components/TaskCard.tsx
import React from 'react';
import { Task } from '../types/index';

interface TaskCardProps {
    task: Task;
    onClick: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
    return (
        <div 
            onClick={() => onClick(task)}
            className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer mb-3 flex flex-col gap-2"
        >
            <div className="font-semibold text-gray-800 break-words">
                Task {task.id.slice(0, 4)}: {task.title}
            </div>
            
            <div className="text-sm text-gray-500">
                assign by : <span className="font-medium text-gray-700">{task.assign_to}</span>
            </div>

             {/* Optional: Show priority badge if needed, though wireframe primarily focuses on Title and Assignee */}
             <div className="flex gap-2 mt-1">
                <span className={`text-xs px-2 py-0.5 rounded-full border ${
                    task.priority === 'HIGH' || task.priority === 'CRITICAL' ? 'bg-red-50 border-red-200 text-red-700' : 
                    task.priority === 'MEDIUM' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 
                    'bg-blue-50 border-blue-200 text-blue-700'
                }`}>
                    {task.priority}
                </span>
            </div>
        </div>
    );
};

export default TaskCard;
