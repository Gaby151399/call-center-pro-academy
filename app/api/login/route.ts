import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { createHash } from 'crypto';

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
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;
    if (!email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const users = await readUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const passwordHash = createHash('sha256').update(password).digest('hex');
    if (passwordHash !== user.passwordHash) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // Authentication successful - return user (without passwordHash)
    const { passwordHash: _ph, ...publicUser } = user as any;
    return NextResponse.json({ success: true, user: publicUser }, { status: 200 });
  } catch (err: any) {
    console.error('Login API error', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
