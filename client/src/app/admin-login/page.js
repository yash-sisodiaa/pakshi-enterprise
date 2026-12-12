'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/sign-in/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || 'Invalid credentials');
      }
      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err.message || 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-[#1e1e1e]/10 shadow-sm">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#a8874c] mb-1">
          Pakshi Operations
        </p>
        <h1 className="font-serif text-3xl text-[#1e1e1e] mb-2">Admin Sign In</h1>
        <p className="text-xs text-[#5c5852] mb-6">
          Authorized Owner, Admin, and Staff accounts only.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@pakshijewellery.in"
              required
              className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
            />
          </div>
          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In to Admin'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#a8874c] hover:underline">
            ← Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
