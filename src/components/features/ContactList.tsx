"use client";

import { useEffect, useState } from 'react';
import { Contact } from '@/lib/types';
import { Phone, Mail, Building, Trash2 } from 'lucide-react';

export function ContactList() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const res = await fetch('/api/contacts');
            const data = await res.json();
            setContacts(data);
        } catch (error) {
            console.error('Failed to fetch contacts', error);
        } finally {
            setLoading(false);
        }
    };

    const deleteContact = async (id: string) => { // In a real app, use optimistic UI
        if (!confirm('Are you sure?')) return;

        // Optimistic update
        setContacts(prev => prev.filter(c => c.id !== id));

        await fetch(`/api/contacts?id=${id}`, { method: 'DELETE' });
    };

    if (loading) return <div className="text-center p-10 text-[hsl(var(--muted-foreground))]">Loading contacts...</div>;

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {contacts.map((contact) => (
                    <div key={contact.id} className="glass-card p-6 flex flex-col gap-4 group hover:scale-[1.02] transition-transform duration-200">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] flex items-center justify-center text-white font-bold text-xl">
                                    {contact.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{contact.name}</h3>
                                    <div className="text-sm text-[hsl(var(--muted-foreground))]">{contact.role}</div>
                                </div>
                            </div>
                            <button
                                onClick={() => deleteContact(contact.id)}
                                className="opacity-0 group-hover:opacity-100 p-2 hover:bg-[hsl(var(--destructive)/0.1)] hover:text-[hsl(var(--destructive))] rounded-md transition-all"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div className="space-y-2 mt-2">
                            <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                                <Building size={16} />
                                <span>{contact.company}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                                <Mail size={16} />
                                <a href={`mailto:${contact.email}`} className="hover:text-[hsl(var(--primary))] transition-colors">{contact.email}</a>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                                <Phone size={16} />
                                <span>{contact.phone}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {contacts.length === 0 && (
                <div className="text-center py-20 bg-[hsl(var(--muted)/0.3)] rounded-xl border border-dashed border-[hsl(var(--border))]">
                    <div className="text-[hsl(var(--muted-foreground))] mb-2">No contacts found</div>
                    <div className="text-sm">Add one to get started.</div>
                </div>
            )}
        </div>
    );
}
