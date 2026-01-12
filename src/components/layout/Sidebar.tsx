"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Users, Trello, CheckSquare, LayoutDashboard } from 'lucide-react';

const navItems = [
    { href: '/', label: 'Overview', icon: LayoutDashboard },
    { href: '/contacts', label: 'Contacts', icon: Users },
    { href: '/deals', label: 'Deals', icon: Trello },
    { href: '/tasks', label: 'Tasks', icon: CheckSquare },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="sidebar">
            <div className="p-6">
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]">
                    CRM.io
                </h2>
            </div>

            <nav className="flex-1 px-4 space-y-2" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t" style={{ borderTop: '1px solid hsl(var(--border))' }}>
                <div className="flex items-center gap-3 px-2">
                    <div className="w-8 h-8 rounded-full" style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'linear-gradient(to right, hsl(var(--primary)), hsl(var(--secondary)))' }} />
                    <div>
                        <div className="text-sm font-medium">Demo User</div>
                        <div className="text-xs text-muted">admin@crm.io</div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
