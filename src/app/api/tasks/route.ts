import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { Task } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
    const db = readDb();
    return NextResponse.json(db.tasks);
}

export async function POST(request: Request) {
    const body = await request.json();
    const db = readDb();

    const newTask: Task = {
        id: uuidv4(),
        ...body,
        isCompleted: false,
        createdAt: new Date().toISOString(),
    };

    db.tasks.push(newTask);
    writeDb(db);

    return NextResponse.json(newTask);
}

// DELETE and PATCH (toggle)
export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const db = readDb();
    db.tasks = db.tasks.filter(t => t.id !== id);
    writeDb(db);

    return NextResponse.json({ success: true });
}

export async function PATCH(request: Request) {
    const body = await request.json();
    const { id, isCompleted } = body;

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const db = readDb();
    const task = db.tasks.find(t => t.id === id);

    if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });

    if (typeof isCompleted === 'boolean') {
        task.isCompleted = isCompleted;
    }

    writeDb(db);
    return NextResponse.json(task);
}
