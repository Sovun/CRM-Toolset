"use client";

import { useEffect, useState } from 'react';
import { TaskList } from "@/components/features/TaskList";
import { AddTaskModal } from "@/components/features/AddTaskModal";
import { Plus } from "lucide-react";

export default function TasksPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleTaskAdded = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="animate-fade-in container">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Tasks</h1>
                    <p className="text-muted">Your to-do list for closing deals.</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn btn-primary"
                >
                    <Plus size={20} />
                    Add Task
                </button>
            </header>

            <TaskList key={refreshKey} />

            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onTaskAdded={handleTaskAdded}
            />
        </div>
    );
}
