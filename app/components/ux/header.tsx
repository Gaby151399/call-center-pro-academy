"use client"

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '../icons/logo';

export default function Header(){
    const [user, setUser] = useState<any | null>(null);
    const [theme, setTheme] = useState<string | null>(null);
    const router = useRouter();

    useEffect(()=>{
        try{
            const raw = localStorage.getItem('currentUser');
            if(raw) setUser(JSON.parse(raw));
        }catch(e){}

        function onUpdated(){
            try{ const r = localStorage.getItem('currentUser'); setUser(r ? JSON.parse(r) : null); }catch(e){}
        }
        window.addEventListener('user:updated', onUpdated);
        return () => window.removeEventListener('user:updated', onUpdated);
    },[])

    // Theme setup
    useEffect(()=>{
        try{
            const stored = localStorage.getItem('theme');
            const bodyTheme = (document?.body?.dataset as any)?.theme;
            const initial = stored || bodyTheme || 'dracula';
            setTheme(initial);
            if (document?.body) document.body.setAttribute('data-theme', initial);
        }catch(e){}
    },[])

    useEffect(()=>{
        if(!theme) return;
        try{
            if (document?.body) document.body.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
        }catch(e){}
    },[theme])

    function logout(){
        try{ localStorage.removeItem('currentUser'); }catch(e){}
        setUser(null);
        window.dispatchEvent(new Event('user:updated'));
        router.push('/login');
    }

    return(
        <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <Link href="/" className="btn btn-ghost normal-case text-xl flex items-center gap-2 w-fit hover:bg-none">
                    <Logo type="mini" BgColor="#fff" />
                </Link>
            </div>
            <div className="flex-none">
                <div className="mr-2 inline-block">
                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost" aria-label="Theme selector">{theme ?? 'Theme'}</label>
                        <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                            {['dracula','dark','synthwave','cupcake','business'].map(t=> (
                                <li key={t}><a onClick={()=>setTheme(t)}>{t}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>
                {user ? (
                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                {user.photo ? (
                                    <img src={user.photo} alt="avatar" />
                                ) : (
                                    <div className="flex items-center justify-center w-10 h-10 bg-base-200 text-sm font-bold">
                                        {user.name ? user.name.split(' ').map((n:any)=>n[0]).join('').slice(0,3).toUpperCase() : 'U'}
                                    </div>
                                )}
                            </div>
                        </label>
                        <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                            <li><Link href="/profile">Profile</Link></li>
                            <li><a onClick={logout}>Logout</a></li>
                        </ul>
                    </div>
                ) : (
                    <div className="flex gap-3 items-center">
                        <Link href="/login" className="btn btn-ghost">Login</Link>
                        <Link href="/register" className="btn btn-primary">Register</Link>
                    </div>
                )}
            </div>
        </div>
    )
}