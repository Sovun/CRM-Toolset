"use client";

import { useEffect, useState } from 'react';
import { Deal } from '@/lib/types';
import { BadgeDollarSign, Calendar, ArrowRight } from 'lucide-react';

const STAGES = ['Lead', 'Negotiation', 'Proposal', 'Won', 'Lost'] as const;

export function DealBoard() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDeals();
    }, []);

    const fetchDeals = async () => {
        try {
            const res = await fetch('/api/deals');
            const data = await res.json();
            setDeals(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const updateStage = async (dealId: string, newStage: string) => {
        // Optimistic
        setDeals(prev => prev.map(d => d.id === dealId ? { ...d, stage: newStage as any } : d));

        await fetch('/api/deals', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: dealId, stage: newStage })
        });
    };

    if (loading) return <div>Loading pipeline...</div>;

    return (
        <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem', height: 'calc(100vh - 200px)' }}>
            {STAGES.map(stage => {
                const stageDeals = deals.filter(d => d.stage === stage);
                const value = stageDeals.reduce((acc, curr) => acc + Number(curr.value), 0);

                return (
                    <div key={stage} style={{
                        minWidth: '320px',
                        display: 'flex',
                        flexDirection: 'column',
                        backgroundColor: 'hsl(var(--card))',
                        borderRadius: 'var(--radius-xl)',
                        border: '1px solid hsl(var(--border))'
                    }}>
                        <div style={{
                            padding: '1rem',
                            borderBottom: '1px solid hsl(var(--border))',
                            backgroundColor: 'hsl(var(--muted)/0.3)',
                            borderTopLeftRadius: 'var(--radius-xl)',
                            borderTopRightRadius: 'var(--radius-xl)',
                            position: 'sticky',
                            top: 0,
                            backdropFilter: 'blur(8px)',
                            zIndex: 10
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                <h3 className="font-bold text-lg" style={{ margin: 0 }}>{stage}</h3>
                                <span style={{
                                    fontSize: '0.75rem',
                                    fontFamily: 'monospace',
                                    backgroundColor: 'hsla(var(--primary)/0.1)',
                                    color: 'hsl(var(--primary))',
                                    padding: '0.125rem 0.5rem',
                                    borderRadius: '999px'
                                }}>
                                    {stageDeals.length}
                                </span>
                            </div>
                            <div className="text-sm text-muted">
                                ${value.toLocaleString()}
                            </div>
                        </div>

                        <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1, overflowY: 'auto' }}>
                            {stageDeals.map(deal => (
                                <div key={deal.id} className="glass-card p-4 relative" style={{ cursor: 'pointer', transition: 'all 0.2s' }}>
                                    <h4 className="font-bold mb-1">{deal.title}</h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'hsl(var(--success))', fontWeight: 'bold', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                        <BadgeDollarSign size={14} />
                                        {Number(deal.value).toLocaleString()}
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                                        <Calendar size={12} />
                                        {new Date(deal.expectedCloseDate).toLocaleDateString()}
                                    </div>

                                    {/* Quick Actions overlay */}
                                    <div style={{ position: 'absolute', top: '0.5rem', right: '0.5rem' }}>
                                        {stage !== 'Won' && stage !== 'Lost' && (
                                            <button
                                                onClick={() => {
                                                    const idx = STAGES.indexOf(stage);
                                                    if (idx < STAGES.length - 1) updateStage(deal.id, STAGES[idx + 1]);
                                                }}
                                                className="btn btn-primary"
                                                style={{ padding: '0.375rem', borderRadius: '50%' }}
                                                title="Advance Stage"
                                            >
                                                <ArrowRight size={14} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {stageDeals.length === 0 && (
                                <div style={{
                                    height: '5rem',
                                    border: '2px dashed hsl(var(--border))',
                                    borderRadius: 'var(--radius-lg)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'hsl(var(--muted-foreground))',
                                    fontSize: '0.875rem'
                                }}>
                                    Empty
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
