'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { Button } from '@/components/ui/Button';

function AccountForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/products';

  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'signin' ? '/api/auth/sign-in/email' : '/api/auth/sign-up/email';
      const payload = mode === 'signin' ? { email, password } : { name, phone, email, password };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }
      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(err.message || 'Unable to authenticate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-[#1e1e1e]/10 shadow-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-1">
        {mode === 'signin' ? 'Welcome Back' : 'Join Pakshi'}
      </p>
      <h1 className="text-2xl font-serif font-light text-[#1e1e1e] mb-6">
        {mode === 'signin' ? 'Customer Sign In' : 'Create Account'}
      </h1>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
          <>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ananya Sharma"
                required
                className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                required
                className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
              />
            </div>
          </>
        )}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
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
            minLength={8}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
          />
        </div>
        <Button type="submit" variant="primary" className="w-full" disabled={loading}>
          {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
        </Button>
      </form>

      <div className="mt-5 text-center text-xs text-[#5c5852]">
        {mode === 'signin' ? (
          <button type="button" onClick={() => setMode('signup')} className="text-[#a8874c] hover:underline">
            New to Pakshi? Create an account
          </button>
        ) : (
          <button type="button" onClick={() => setMode('signin')} className="text-[#a8874c] hover:underline">
            Already have an account? Sign In
          </button>
        )}
      </div>

      <div className="mt-4 text-center text-xs text-[#5c5852]">
        <Link href="/products" className="hover:underline">
          Continue Shopping →
        </Link>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-md w-full mx-auto px-4 py-16">
        <Suspense fallback={<div className="text-center text-sm text-[#5c5852]">Loading...</div>}>
          <AccountForm />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
