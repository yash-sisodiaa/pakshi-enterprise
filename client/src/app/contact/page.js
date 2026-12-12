'use client';

import { useState } from 'react';
import { Mail, Phone, CheckCircle2 } from 'lucide-react';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { Button } from '@/components/ui/Button';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    orderNumber: '',
    topic: 'Order Issue',
    message: '',
  });
  const [ticketId, setTicketId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setTicketId('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/support/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Please check your details and try again.');
      }
      setTicketId(data.ticketId);
      setForm({ name: '', email: '', phone: '', orderNumber: '', topic: 'Order Issue', message: '' });
    } catch (err) {
      setError(err.message || 'Unable to submit query right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#a8874c] mb-2">
            Customer Concierge
          </p>
          <h1 className="font-serif text-4xl font-light text-[#1e1e1e] mb-3">
            Raise a Query
          </h1>
          <p className="text-sm text-[#5c5852]">
            Need help with an order, sizing, or bridal styling? Reach out to our team directly.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#efeae2]/60 p-6 rounded-2xl border border-[#1e1e1e]/8 space-y-6 h-fit">
            <div>
              <h2 className="font-serif text-xl text-[#1e1e1e] mb-1">Direct Support</h2>
              <p className="text-xs text-[#5c5852]">Mon – Sat, 10:00 AM – 7:00 PM IST</p>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#a8874c] mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#5c5852]">Email</p>
                <a
                  href="mailto:yashsisodia5062@gmail.com"
                  className="text-sm font-medium text-[#1e1e1e] hover:text-[#a8874c] break-all"
                >
                  yashsisodia5062@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#a8874c] mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#5c5852]">Phone / WhatsApp</p>
                <a
                  href="tel:+918979697810"
                  className="text-sm font-medium text-[#1e1e1e] hover:text-[#a8874c]"
                >
                  +91 8979697810
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-2 bg-white p-8 rounded-2xl border border-[#1e1e1e]/10 shadow-sm space-y-4"
          >
            {ticketId && (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Query submitted! Ticket ID: <strong>{ticketId}</strong>. We will reply shortly.
                </span>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
                {error}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Ananya Sharma"
                  className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  required
                  placeholder="9876543210"
                  className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                  Order Number (Optional)
                </label>
                <input
                  type="text"
                  value={form.orderNumber}
                  onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                  placeholder="PK-123456"
                  className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                Query Type
              </label>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
              >
                <option value="Order Issue">Order Issue</option>
                <option value="Product Inquiry">Product Inquiry</option>
                <option value="Return / Refund">Return / Refund</option>
                <option value="Bulk / Bridal">Bulk / Bridal</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5c5852] mb-1">
                Your Message
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                minLength={10}
                placeholder="Tell us how we can help..."
                className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md focus:outline-none focus:border-[#c9a96e]"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Query'}
            </Button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
