import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { randomUUID, createHash } from 'crypto';

type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

const USERS_FILE = path.join(process.cwd(), 'user.json');

async function readUsers(): Promise<User[]> {
  try {
    const raw = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(raw) as User[];
  } catch (err: any) {
    // If file doesn't exist, return empty list
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeUsers(users: User[]) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const users = await readUsers();

    const existed = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existed) {
      return NextResponse.json({ error: 'User already exists' }, { status: 409 });
    }

    const passwordHash = createHash('sha256').update(password).digest('hex');

    const newUser: User = {
      id: randomUUID(),
      name,
      email,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await writeUsers(users);

    // Return the created user (without the password hash)
    const { passwordHash: _ph, ...publicUser } = newUser as any;
    return NextResponse.json({ success: true, user: publicUser }, { status: 201 });
  } catch (err: any) {
    console.error('Register API error', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
