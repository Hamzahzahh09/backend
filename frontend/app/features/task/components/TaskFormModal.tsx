/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/features/task/components/TaskFormModal.tsx

import * as Yup from 'yup'; 
import { TaskPriority, TaskStatus, SingleTaskPayload, BatchTaskPayload, CreateTaskDto } from '../types/index'; 
import { useState } from 'react';
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';

// --- SCHEMA ---
const TaskStatusEnum: TaskStatus[] = ['CREATED', 'ON_GOING', 'COMPLETED', 'PROBLEM'];
const TaskPriorityEnum: TaskPriority[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

const baseTaskSchema = Yup.object().shape({
    title: Yup.string().required('Judul tugas wajib diisi.').max(100, 'Judul maksimal 100 karakter.'),
    description: Yup.string(),
    priority: Yup.string().oneOf(TaskPriorityEnum).required('Prioritas wajib diisi.'),
    status: Yup.string().oneOf(TaskStatusEnum).required('Status wajib diisi.'),
    assign_to: Yup.string().required('Nama Assignee wajib diisi.'),
    due_date: Yup.date().required('Tanggal penyelesaian wajib diisi.'),
    problem_desc: Yup.string().nullable().when('status', {
        is: 'PROBLEM',
        then: (schema) => schema.required('Penjelasan masalah wajib diisi.'),
        otherwise: (schema) => schema.notRequired().nullable(),
    }),
});

const BatchTaskSchema = Yup.array().of(baseTaskSchema).min(1).required();

interface TaskFormValues extends CreateTaskDto { id?: string | null; }

interface TaskFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialValues: TaskFormValues;
    onSubmit: (values: SingleTaskPayload | BatchTaskPayload, isBatch: boolean, helpers?: FormikHelpers<any>) => void;
    onDelete?: () => void; // New prop for Delete action within Update modal
    isUpdate?: boolean; 
    isSubmitting: boolean;
}

const TaskFormModal: React.FC<TaskFormModalProps> = ({
    isOpen,
    onClose,
    initialValues,
    onSubmit,
    onDelete,
    isUpdate = false,
    isSubmitting,
}) => {
    const [isBatchMode, setIsBatchMode] = useState(false);
    const [batchJsonInput, setBatchJsonInput] = useState('');
    const [batchError, setBatchError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleBatchSubmit = () => {
        setBatchError(null);
        try {
            const parsedData: BatchTaskPayload = JSON.parse(batchJsonInput);
            BatchTaskSchema.validateSync(parsedData, { abortEarly: false });
            onSubmit(parsedData, true);
        } catch (error: any) {
            setBatchError(error instanceof SyntaxError ? 'Invalid JSON' : (error.name === 'ValidationError' ? error.errors.join(', ') : 'Validation Error'));
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50 font-sans">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden border border-gray-200">
                
                {/* Header */}
                <div className="p-6 text-center border-b border-gray-100 relative">
                    <h3 className="text-xl font-bold text-gray-800 uppercase tracking-wide">
                        {isUpdate ? 'UPDATE TASK' : 'CREATE TASK'}
                    </h3>
                    <button 
                        onClick={onClose}
                        className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 transition-colors text-2xl leading-none"
                    >
                        &times;
                    </button>
                </div>

                {/* Batch Toggle (Create Only) */}
                {!isUpdate && (
                     <div className="flex justify-end px-6 pt-2">
                        <button onClick={() => setIsBatchMode(!isBatchMode)} className="text-xs text-blue-600 underline">
                            {isBatchMode ? 'Switch to Single Form' : 'Switch to Batch JSON'}
                        </button>
                    </div>
                )}

                {isBatchMode && !isUpdate ? (
                    <div className="p-6">
                        <textarea
                            className="w-full border p-4 rounded-xl font-mono text-xs h-64 focus:ring-2 focus:ring-gray-300 outline-none"
                            value={batchJsonInput}
                            onChange={e => setBatchJsonInput(e.target.value)}
                            placeholder='[{"title": "Task 1", ...}]'
                        />
                         {batchError && <p className="text-red-500 text-xs mt-2">{batchError}</p>}
                         <div className="mt-4 flex justify-center">
                            <button onClick={handleBatchSubmit} className="btn-primary px-8 py-2 border rounded-full hover:bg-gray-50">Simpan Batch</button>
                         </div>
                    </div>
                ) : (
                    <Formik
                        initialValues={initialValues}
                        validationSchema={baseTaskSchema}
                        onSubmit={(values, helpers) => onSubmit(values, false, helpers)}
                        enableReinitialize
                    >
                        {({ values, errors, touched, setFieldValue }) => (
                            <Form className="p-6 space-y-5">
                                {/* Title */}
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Title *</label>
                                    <Field name="title" className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-400" />
                                    <ErrorMessage name="title" component="div" className="text-red-500 text-xs ml-1 mt-1" />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Deskripsi</label>
                                    <Field name="description" className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-400" />
                                </div>

                                {/* Group: Priority & Status */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Priority */}
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Priority *</label>
                                        <div className="flex border border-gray-300 rounded-xl overflow-hidden">
                                            {TaskPriorityEnum.map((p) => (
                                                <button
                                                    key={p}
                                                    type="button"
                                                    onClick={() => setFieldValue('priority', p)}
                                                    className={`flex-1 py-3 text-xs font-medium transition-colors ${values.priority === p ? 'bg-gray-100 text-black' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                                                >
                                                    {p}
                                                </button>
                                            ))}
                                        </div>
                                        <ErrorMessage name="priority" component="div" className="text-red-500 text-xs ml-1 mt-1" />
                                    </div>

                                    {/* Status */}
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Status *</label>
                                         <div className="flex border border-gray-300 rounded-xl overflow-hidden">
                                            {TaskStatusEnum.map((s) => (
                                                <button
                                                    key={s}
                                                    type="button"
                                                    onClick={() => setFieldValue('status', s)}
                                                    className={`flex-1 py-3 text-xs font-medium transition-colors ${values.status === s ? 'bg-gray-100 text-black' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                                                >
                                                    {s.replace('_', ' ')}
                                                </button>
                                            ))}
                                        </div>
                                        <ErrorMessage name="status" component="div" className="text-red-500 text-xs ml-1 mt-1" />
                                    </div>
                                </div>

                                {/* Group: Assign & Date */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Assign to *</label>
                                        <Field name="assign_to" className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-400" />
                                        <ErrorMessage name="assign_to" component="div" className="text-red-500 text-xs ml-1 mt-1" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Tanggal Penyelesaian *</label>
                                        <Field type="date" name="due_date" className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-400" />
                                        <ErrorMessage name="due_date" component="div" className="text-red-500 text-xs ml-1 mt-1" />
                                    </div>
                                </div>

                                {/* Problem Desc */}
                                {values.status === 'PROBLEM' && (
                                     <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1 ml-1">Permasalahan</label>
                                        <Field name="problem_desc" className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gray-400" />
                                        <ErrorMessage name="problem_desc" component="div" className="text-red-500 text-xs ml-1 mt-1" />
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="pt-6 flex justify-between items-center gap-4">
                                     {isUpdate ? (
                                        <>
                                            <button 
                                                type="submit" 
                                                disabled={isSubmitting} 
                                                className="flex-1 border border-black text-black py-3 rounded-full hover:bg-gray-50 font-medium transition-colors"
                                            >
                                                Perbaharui
                                            </button>
                                            <button 
                                                type="button" 
                                                onClick={onDelete}
                                                className="flex-1 border border-red-500 text-red-500 py-3 rounded-full hover:bg-red-50 font-medium transition-colors"
                                            >
                                                Hapus
                                            </button>
                                        </>
                                     ) : (
                                        <div className="w-full flex justify-center">
                                            <button 
                                                type="submit" 
                                                disabled={isSubmitting} 
                                                className="w-1/2 border border-black text-black py-3 rounded-full hover:bg-gray-50 font-medium transition-colors text-center"
                                            >
                                                Simpan
                                            </button>
                                        </div>
                                     )}
                                </div>
                                {isUpdate && (
                                    <div className="text-center mt-2">
                                        <button type="button" onClick={onClose} className="text-gray-400 text-sm hover:text-gray-600">Batal/Close</button>
                                    </div>
                                )}
                            </Form>
                        )}
                    </Formik>
                )}
            </div>
        </div>
    );
};

export default TaskFormModal;
