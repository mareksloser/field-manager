import Database from 'better-sqlite3';
import bcrypt from 'bcrypt';
import path from 'path';

const db = new Database(path.join(process.cwd(), 'data', 'users.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    fullName TEXT NOT NULL,
    role TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    pinHash TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export interface User {
    id: number;
    username: string;
    fullName: string;
    role: string;
    email: string;
    pinHash: string;
}

export function createUser(username: string, fullName: string, role: string, email: string, pin: string) {
    const saltRounds = 10;
    const pinHash = bcrypt.hashSync(pin, saltRounds);

    const stmt = db.prepare(`
        INSERT INTO users (username, fullName, role, email, pinHash)
        VALUES (?, ?, ?, ?, ?)
    `);

    return stmt.run(username, fullName, role, email, pinHash);
}

export function findUserByUsername(username: string): User | undefined {
    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    return stmt.get(username) as User | undefined;
}

export async function verifyUser(username: string, pin: string): Promise<User | null> {
    const user = findUserByUsername(username);

    if (!user) {
        return null;
    }

    const isValid = await bcrypt.compare(pin, user.pinHash);
    return isValid ? user : null;
}

export function getAllUsers(): User[] {
    const stmt = db.prepare('SELECT id, username, fullName, role, email, createdAt FROM users');
    return stmt.all() as User[];
}

export default db;
