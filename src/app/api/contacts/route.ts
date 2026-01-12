import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { Contact } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
    const db = readDb();
    return NextResponse.json(db.contacts);
}

export async function POST(request: Request) {
    const body = await request.json();
    const db = readDb();

    const newContact: Contact = {
        id: uuidv4(),
        ...body,
        createdAt: new Date().toISOString(),
    };

    db.contacts.push(newContact);
    writeDb(db);

    return NextResponse.json(newContact);
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const db = readDb();
    db.contacts = db.contacts.filter(c => c.id !== id);
    writeDb(db);

    return NextResponse.json({ success: true });
}
