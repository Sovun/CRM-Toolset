"use client";

import { useState } from 'react';
import { DealBoard } from "@/components/features/DealBoard";
import { AddDealModal } from "@/components/features/AddDealModal";
import { Plus } from "lucide-react";

export default function DealsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleDealAdded = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="animate-fade-in h-full flex flex-col">
            <header className="flex items-center justify-between mb-6 shrink-0">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Deals Pipeline</h1>
                    <p className="text-[hsl(var(--muted-foreground))]">Track your revenue and opportunities.</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-[hsl(var(--primary))] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium shadow-lg shadow-[hsl(var(--primary)/0.3)]"
                >
                    <Plus size={20} />
                    New Deal
                </button>
            </header>

            <div className="flex-1 min-h-0">
                <DealBoard key={refreshKey} />
            </div>

            <AddDealModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onDealAdded={handleDealAdded}
            />
        </div>
    );
}
