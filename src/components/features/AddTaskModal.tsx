"use client";

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Task } from '@/lib/types';

interface AddTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onTaskAdded: (task: Task) => void;
}

export function AddTaskModal({ isOpen, onClose, onTaskAdded }: AddTaskModalProps) {
    const [formData, setFormData] = useState({
        title: '',
        dueDate: '',
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                const newTask = await res.json();
                onTaskAdded(newTask);
                onClose();
                setFormData({ title: '', dueDate: '' });
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Add New Task">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="text-sm font-medium mb-4 block">Task Description</label>
                    <input
                        name="title"
                        required
                        placeholder="Follow up with client..."
                        value={formData.title}
                        onChange={handleChange}
                        className="input"
                    />
                </div>

                <div>
                    <label className="text-sm font-medium mb-4 block">Due Date</label>
                    <input
                        name="dueDate"
                        type="date"
                        value={formData.dueDate}
                        onChange={handleChange}
                        className="input"
                    />
                </div>

                <div className="flex justify-between gap-3 mt-4 pt-4" style={{ borderTop: '1px solid hsl(var(--border))', justifyContent: 'flex-end' }}>
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn btn-ghost"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary"
                        style={{ opacity: loading ? 0.5 : 1 }}
                    >
                        {loading ? 'Adding...' : 'Add Task'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
