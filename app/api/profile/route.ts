import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  photo?: string;
};

const USERS_FILE = path.join(process.cwd(), 'user.json');
const PROFILE_PHOTOS_DIR = path.join(process.cwd(), 'public', 'profile-photos');

async function readUsers(): Promise<User[]> {
  try {
    const raw = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(raw) as User[];
  } catch (err: any) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeUsers(users: User[]) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

async function ensureProfilePhotoDir() {
  try {
    await fs.mkdir(PROFILE_PHOTOS_DIR, { recursive: true });
  } catch (err) {
    // ignore
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, name, photoBase64 } = body;
    if (!id) {
      return NextResponse.json({ error: 'Missing user id' }, { status: 400 });
    }

    const users = await readUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Update name if provided
    if (typeof name === 'string' && name.trim().length > 0) {
      users[idx].name = name.trim();
    }

    // If photoBase64 is provided (data:image/png;base64,...), decode and write
    if (photoBase64) {
      await ensureProfilePhotoDir();
      const matches = photoBase64.match(/^data:(image\/(png|jpeg|jpg));base64,(.+)$/);
      const ext = matches ? (matches[2] === 'jpeg' ? 'jpg' : matches[2]) : 'png';
      const base64Data = matches ? matches[3] : photoBase64;
      const buffer = Buffer.from(base64Data, 'base64');
      const filename = `${users[idx].id}.${ext}`;
      const filepath = path.join(PROFILE_PHOTOS_DIR, filename);
      await fs.writeFile(filepath, buffer);
      users[idx].photo = `/profile-photos/${filename}`;
    }

    await writeUsers(users);
    const { passwordHash: _ph, ...publicUser } = users[idx] as any;
    return NextResponse.json({ success: true, user: publicUser }, { status: 200 });
  } catch (err: any) {
    console.error('Profile update error', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
