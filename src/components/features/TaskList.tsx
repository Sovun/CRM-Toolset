"use client";

import { useEffect, useState } from 'react';
import { Task } from '@/lib/types';
import { Calendar, Check, Trash2, Clock } from 'lucide-react';

export function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await fetch('/api/tasks');
            const data = await res.json();
            setTasks(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const toggleTask = async (task: Task) => {
        // Optimistic
        setTasks(prev => prev.map(t => t.id === task.id ? { ...t, isCompleted: !t.isCompleted } : t));

        await fetch('/api/tasks', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: task.id, isCompleted: !task.isCompleted })
        });
    };

    const deleteTask = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        setTasks(prev => prev.filter(t => t.id !== id));
        await fetch(`/api/tasks?id=${id}`, { method: 'DELETE' });
    };

    if (loading) return <div>Loading tasks...</div>;

    const activeTasks = tasks.filter(t => !t.isCompleted);
    const completedTasks = tasks.filter(t => t.isCompleted);

    return (
        <div className="flex flex-col gap-8">
            {/* Active Tasks */}
            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <Clock className="text-primary" size={20} />
                    In Progress ({activeTasks.length})
                </h3>

                <div className="grid gap-3">
                    {activeTasks.map(task => (
                        <div key={task.id} className="glass-card p-4 flex items-center justify-between group hover-border">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => toggleTask(task)}
                                    className="w-6 h-6 rounded-full border-2 border-muted hover-primary flex items-center justify-center pointer"
                                    style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', border: '2px solid hsl(var(--muted-foreground))', background: 'transparent', cursor: 'pointer' }}
                                >
                                    <span className="sr-only">Complete</span>
                                </button>
                                <div>
                                    <div className="font-medium text-lg">{task.title}</div>
                                    <div className="text-sm text-muted flex items-center gap-1">
                                        <Calendar size={12} />
                                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => deleteTask(task.id)}
                                className="btn btn-ghost"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {activeTasks.length === 0 && <div className="text-muted italic">No active tasks.</div>}
                </div>
            </div>

            {/* Completed Tasks */}
            {completedTasks.length > 0 && (
                <div className="flex flex-col gap-4" style={{ opacity: 0.7 }}>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Check style={{ color: 'hsl(var(--success))' }} size={20} />
                        Completed ({completedTasks.length})
                    </h3>

                    <div className="grid gap-3">
                        {completedTasks.map(task => (
                            <div key={task.id} className="p-4 rounded-xl border flex items-center justify-between" style={{ backgroundColor: 'hsl(var(--muted) / 0.3)', borderRadius: 'var(--radius-xl)' }}>
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => toggleTask(task)}
                                        style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', background: 'hsl(var(--success))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}
                                    >
                                        <Check size={14} />
                                    </button>
                                    <div style={{ textDecoration: 'line-through', color: 'hsl(var(--muted-foreground))' }}>
                                        {task.title}
                                    </div>
                                </div>

                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="btn btn-ghost"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
