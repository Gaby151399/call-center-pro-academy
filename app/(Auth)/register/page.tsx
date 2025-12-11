"use client"

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agree, setAgree] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        if (!agree) {
            setError('You must agree to terms');
            return;
        }
        setError(null);
        setLoading(true);
        console.log('Register attempt:', { name, email, password, agree });
        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();
            if (res.status === 201) {
                setSuccess('Registration successful. Redirecting to login...');
                setTimeout(() => router.push('/login'), 1200);
            } else if (res.status === 409) {
                setError(data.error || 'User already exists');
            } else if (res.status === 400) {
                setError(data.error || 'Invalid data');
            } else {
                setError(data.error || 'An error occurred');
            }
        } catch (err) {
            console.error('Registration failed', err);
            setError('Failed to register. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title justify-center">Register</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="label" htmlFor="name">
                                <span className="label-text">Name</span>
                            </label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Full name"
                                className="input input-bordered w-full"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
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
                        <div>
                            <label className="label" htmlFor="confirmPassword">
                                <span className="label-text">Confirm Password</span>
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                placeholder="confirm password"
                                className="input input-bordered w-full"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <label className="label cursor-pointer">
                                <span className="label-text">I agree to terms</span>
                                <input
                                    type="checkbox"
                                    className="checkbox"
                                    checked={agree}
                                    onChange={(e) => setAgree(e.target.checked)}
                                />
                            </label>
                        </div>
                        <div>
                            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                                Register
                            </button>
                        </div>
                        {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
                        {success && <div className="text-green-500 text-sm mt-2">{success}</div>}
                    </form>
                    <div className="text-center mt-4">
                        <span>Already have an account? </span>
                        <Link href="/login" className="link link-primary">
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}