"use client";

import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Deal, Contact } from '@/lib/types';

interface AddDealModalProps {
    isOpen: boolean;
    onClose: () => void;
    onDealAdded: (deal: Deal) => void;
}

export function AddDealModal({ isOpen, onClose, onDealAdded }: AddDealModalProps) {
    const [formData, setFormData] = useState({
        title: '',
        value: '',
        stage: 'Lead',
        contactId: '',
        expectedCloseDate: ''
    });
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetch('/api/contacts').then(r => r.json()).then(setContacts);
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/deals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, value: Number(formData.value) })
            });

            if (res.ok) {
                const newDeal = await res.json();
                onDealAdded(newDeal);
                onClose();
                setFormData({ title: '', value: '', stage: 'Lead', contactId: '', expectedCloseDate: '' });
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Deal">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Deal Title</label>
                    <input
                        name="title"
                        required
                        placeholder="Big enterprise license"
                        value={formData.title}
                        onChange={handleChange}
                        className="input"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Value ($)</label>
                        <input
                            name="value"
                            type="number"
                            required
                            placeholder="10000"
                            value={formData.value}
                            onChange={handleChange}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Close Date</label>
                        <input
                            name="expectedCloseDate"
                            type="date"
                            required
                            value={formData.expectedCloseDate}
                            onChange={handleChange}
                            className="input"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Contact Person</label>
                        <select
                            name="contactId"
                            required
                            value={formData.contactId}
                            onChange={handleChange}
                            className="input"
                        >
                            <option value="">Select a contact</option>
                            {contacts.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Stage</label>
                        <select
                            name="stage"
                            value={formData.stage}
                            onChange={handleChange}
                            className="input"
                        >
                            {['Lead', 'Negotiation', 'Proposal', 'Won', 'Lost'].map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-4" style={{ borderTop: '1px solid hsl(var(--border))' }}>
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
                    >
                        {loading ? 'Saving...' : 'Create Deal'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
