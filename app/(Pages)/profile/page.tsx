"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [user, setUser] = useState<any | null>(null);
  const [name, setName] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const raw = localStorage.getItem('currentUser');
      if (raw) {
        const u = JSON.parse(raw);
        setUser(u);
        setName(u.name || '');
        if (u.photo) setPhotoPreview(u.photo);
      } else {
        router.push('/login');
      }
    } catch (e) {
      router.push('/login');
    }
  }, [router]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhotoFile(f);
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(f);
  }

  async function saveProfile() {
    if (!user) return;
    setSaving(true);
    setMessage(null);
    try {
      let photoBase64 = undefined;
      if (photoFile) {
        // convert to base64
        photoBase64 = await new Promise<string | undefined>((res) => {
          const r = new FileReader();
          r.onload = () => res(r.result as string);
          r.readAsDataURL(photoFile);
        });
      }

      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: user.id, name, photoBase64 }),
      });
      const data = await res.json();
        if (res.status === 200) {
        setMessage('Profile updated.');
        // Update localStorage and user state
        const updated = data.user;
        localStorage.setItem('currentUser', JSON.stringify(updated));
          window.dispatchEvent(new Event('user:updated'));
        setUser(updated);
        setPhotoPreview(updated.photo || null);
      } else {
        setMessage(data.error || 'Failed to update');
      }
    } catch (err) {
      setMessage('Failed to update');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-6">
      <div className="card w-full max-w-2xl bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Edit Profile</h2>
          {user && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1 flex flex-col items-center">
                <div className="avatar mb-4">
                  <div className="w-40 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    {photoPreview ? (
                      <img src={photoPreview} alt="avatar" />
                    ) : (
                      <div className="flex items-center justify-center w-40 h-40 bg-base-200 text-3xl font-bold">
                        {user.name ? user.name.split(' ').map((n:any)=>n[0]).join('').slice(0,3).toUpperCase() : 'U'}
                      </div>
                    )}
                  </div>
                </div>

                <input type="file" accept="image/*" onChange={handleFileChange} className="file-input file-input-bordered w-full max-w-xs" />
              </div>

              <div className="col-span-2">
                <label className="label">Name</label>
                <input className="input input-bordered w-full mb-4" value={name} onChange={e=>setName(e.target.value)} />

                <label className="label">Email</label>
                <input className="input input-bordered w-full mb-4" value={user.email} disabled />

                <div className="flex gap-3 mt-4">
                  <button onClick={saveProfile} className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
                  <button onClick={()=>router.push('/')} className="btn btn-ghost">Cancel</button>
                </div>
                {message && <div className="text-sm mt-4">{message}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
