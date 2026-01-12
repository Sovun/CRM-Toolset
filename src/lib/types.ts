export interface Contact {
    id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    role: string;
    avatarUrl?: string; // Optional URL or gradient fallback
    createdAt: string;
}

export interface Deal {
    id: string;
    title: string;
    value: number;
    stage: 'Lead' | 'Negotiation' | 'Proposal' | 'Won' | 'Lost';
    contactId: string;
    expectedCloseDate: string;
    createdAt: string;
}

export interface Task {
    id: string;
    title: string;
    dueDate: string;
    isCompleted: boolean;
    relatedEntityId?: string; // Could be contact or deal ID
    createdAt: string;
}
