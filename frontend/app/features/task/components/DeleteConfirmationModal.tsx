import React from 'react';
import { Task } from '../types/index';

interface Props { isOpen: boolean; onClose: () => void; onConfirm: () => void; isDeleting: boolean; task: Task | null; }

const DeleteConfirmationModal: React.FC<Props> = ({ isOpen, onClose, onConfirm, isDeleting, task }) => {
    if (!isOpen || !task) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-sm">
                <h3 className="text-lg font-bold text-red-600 mb-2">Hapus Tugas?</h3>
                <p className="text-gray-600 mb-6">Anda yakin ingin menghapus <b>{task.title}</b>? Aksi ini permanen.</p>
                <div className="flex justify-end space-x-2">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Batal</button>
                    <button onClick={onConfirm} disabled={isDeleting} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50">
                        {isDeleting ? 'Menghapus...' : 'Ya, Hapus'}
                    </button>
                </div>
            </div>
        </div>
    );
};
export default DeleteConfirmationModal;