import fs from 'fs';
import path from 'path';
import { Contact, Deal, Task } from './types';

const DB_PATH = path.join(process.cwd(), 'db.json');

interface Database {
    contacts: Contact[];
    deals: Deal[];
    tasks: Task[];
}

const initialData: Database = {
    contacts: [
        {
            id: '1',
            name: 'Alice Johnson',
            email: 'alice@techcorp.com',
            phone: '+1 555 0101',
            company: 'TechCorp',
            role: 'CTO',
            createdAt: new Date().toISOString(),
        },
        {
            id: '2',
            name: 'Bob Smith',
            email: 'bob@marketing.io',
            phone: '+1 555 0202',
            company: 'Marketing.io',
            role: 'Director',
            createdAt: new Date().toISOString(),
        }
    ],
    deals: [],
    tasks: [],
};

// Helper to ensure DB exists
function ensureDb() {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
    }
}

export function readDb(): Database {
    ensureDb();
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading DB:", error);
        return initialData;
    }
}

export function writeDb(data: Database) {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error writing DB:", error);
    }
}
