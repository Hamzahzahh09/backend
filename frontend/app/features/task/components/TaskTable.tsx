import React from 'react';
import { Task } from '../types/index';

interface Props { tasks: Task[]; onEdit: (t: Task) => void; onDelete: (t: Task) => void; }

const TaskTable: React.FC<Props> = ({ tasks, onEdit, onDelete }) => {
    return (
        <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
            <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-100 uppercase font-medium">
                    <tr>
                        <th className="px-4 py-3">Judul</th>
                        <th className="px-4 py-3">Assign To</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Prioritas</th>
                        <th className="px-4 py-3">Due Date</th>
                        <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                    {tasks.map(task => (
                        <tr key={task.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium text-gray-900">{task.title}</td>
                            <td className="px-4 py-3">{task.assign_to}</td>
                            <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${task.status === 'PROBLEM' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{task.status}</span>
                            </td>
                            <td className="px-4 py-3">{task.priority}</td>
                            <td className="px-4 py-3">{task.due_date ? new Date(task.due_date).toLocaleDateString() : '-'}</td>
                            <td className="px-4 py-3 text-right space-x-2">
                                <button onClick={() => onEdit(task)} className="text-blue-600 hover:underline">Edit</button>
                                <button onClick={() => onDelete(task)} className="text-red-600 hover:underline">Hapus</button>
                            </td>
                        </tr>
                    ))}
                    {tasks.length === 0 && <tr><td colSpan={6} className="text-center py-4">Tidak ada data.</td></tr>}
                </tbody>
            </table>
        </div>
    );
};
export default TaskTable;