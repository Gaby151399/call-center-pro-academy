"use client"

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        try {
            const saved = localStorage.getItem('rememberedEmail');
            if (saved) {
                setEmail(saved);
                setRemember(true);
            }
        } catch (e) {
            // ignore
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            if (res.status === 200) {
                if (remember) {
                    try { localStorage.setItem('rememberedEmail', email); } catch (e) {}
                } else {
                    try { localStorage.removeItem('rememberedEmail'); } catch (e) {}
                }
                // store current user in localStorage
                try { localStorage.setItem('currentUser', JSON.stringify(data.user)); window.dispatchEvent(new Event('user:updated')); } catch (e) {}
                // Redirect to home or dashboard
                router.push('/');
            } else if (res.status === 401) {
                setError(data.error || 'Invalid credentials');
            } else {
                setError(data.error || 'Login failed');
            }
        } catch (err) {
            console.error('Login error', err);
            setError('Failed to login. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title justify-center">Login</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="label" htmlFor="email">
                                <span className="label-text">Email</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="email"
                                className="input input-bordered w-full"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="label" htmlFor="password">
                                <span className="label-text">Password</span>
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="password"
                                className="input input-bordered w-full"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <label className="label cursor-pointer">
                                <span className="label-text">Remember me</span>
                                <input
                                    type="checkbox"
                                    className="checkbox"
                                    checked={remember}
                                    onChange={(e) => setRemember(e.target.checked)}
                                />
                            </label>
                            <Link href="/forgot-password" className="link link-primary">
                                Forgot password?
                            </Link>
                        </div>
                        <div>
                            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </div>
                        {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
                    </form>
                    <div className="text-center mt-4">
                        <span>New to the platform? </span>
                        <Link href="/register" className="link link-primary">
                            Register
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}