import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { Deal } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
    const db = readDb();
    return NextResponse.json(db.deals);
}

export async function POST(request: Request) {
    const body = await request.json();
    const db = readDb();

    const newDeal: Deal = {
        id: uuidv4(),
        ...body,
        createdAt: new Date().toISOString(),
    };

    db.deals.push(newDeal);
    writeDb(db);

    return NextResponse.json(newDeal);
}

// Add PATCH for moving stages
export async function PATCH(request: Request) {
    const body = await request.json();
    const { id, stage } = body;

    if (!id || !stage) return NextResponse.json({ error: 'Missing id or stage' }, { status: 400 });

    const db = readDb();
    const dealIndex = db.deals.findIndex(d => d.id === id);

    if (dealIndex === -1) return NextResponse.json({ error: 'Deal not found' }, { status: 404 });

    db.deals[dealIndex].stage = stage;
    writeDb(db);

    return NextResponse.json(db.deals[dealIndex]);
}
