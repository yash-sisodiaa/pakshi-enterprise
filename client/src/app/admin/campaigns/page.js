'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [form, setForm] = useState({
    name: '',
    headline: '',
    announcementBar: '',
    startsAt: '',
    endsAt: '',
    priority: '10',
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.name || !form.startsAt || !form.endsAt) return;
    setCampaigns([
      {
        id: `camp-${Date.now()}`,
        ...form,
        timezone: 'Asia/Kolkata',
        status: 'SCHEDULED',
      },
      ...campaigns,
    ]);
    setForm({ name: '', headline: '', announcementBar: '', startsAt: '', endsAt: '', priority: '10' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif text-[#1e1e1e]">Festival &amp; Seasonal Campaign Manager</h2>
        <p className="text-xs text-[#5c5852]">
          Launch Diwali, Holi, Valentine&apos;s, or custom campaigns without code changes. Default timezone: Asia/Kolkata.
        </p>
      </div>

      <form onSubmit={handleCreate} className="bg-white p-6 rounded-xl border border-[#1e1e1e]/8 grid sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Campaign Name (e.g. Diwali Sparkle Sale)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          required
        />
        <input
          type="text"
          placeholder="Hero Headline"
          value={form.headline}
          onChange={(e) => setForm({ ...form, headline: e.target.value })}
          className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
        />
        <input
          type="text"
          placeholder="Announcement Bar Text"
          value={form.announcementBar}
          onChange={(e) => setForm({ ...form, announcementBar: e.target.value })}
          className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md sm:col-span-2"
        />
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Starts At (IST)</label>
          <input
            type="datetime-local"
            value={form.startsAt}
            onChange={(e) => setForm({ ...form, startsAt: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Ends At (IST)</label>
          <input
            type="datetime-local"
            value={form.endsAt}
            onChange={(e) => setForm({ ...form, endsAt: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            required
          />
        </div>
        <div className="sm:col-span-2 flex justify-end">
          <Button type="submit" variant="gold">Schedule Campaign</Button>
        </div>
      </form>

      <div className="bg-white rounded-xl border border-[#1e1e1e]/8 p-6">
        {campaigns.length === 0 ? (
          <p className="text-sm text-[#5c5852]">No scheduled campaigns. Storefront is displaying default branding.</p>
        ) : (
          <ul className="divide-y divide-[#1e1e1e]/8 text-sm">
            {campaigns.map((c) => (
              <li key={c.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#1e1e1e]">{c.name}</p>
                  <p className="text-xs text-[#5c5852]">{c.startsAt} → {c.endsAt} ({c.timezone})</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-[#efeae2] text-[#a8874c]">{c.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
