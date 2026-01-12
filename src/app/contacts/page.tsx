"use client";

import { useState } from 'react';
import { ContactList } from "@/components/features/ContactList";
import { AddContactModal } from "@/components/features/AddContactModal";
import { Plus } from "lucide-react";

export default function ContactsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleContactAdded = () => {
        // Contact added, refresh list
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="animate-fade-in">
            <header className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Contacts</h1>
                    <p className="text-[hsl(var(--muted-foreground))]">Manage your relationships and network.</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-[hsl(var(--primary))] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium shadow-lg shadow-[hsl(var(--primary)/0.3)]"
                >
                    <Plus size={20} />
                    Add Contact
                </button>
            </header>

            <ContactList key={refreshKey} />

            <AddContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onContactAdded={handleContactAdded}
            />
        </div>
    );
}
