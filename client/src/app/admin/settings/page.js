'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    storeName: 'Pakshi',
    freeShippingThreshold: '999',
    defaultShippingFee: '79',
    gstRatePercent: '3',
    supportEmail: 'yashsisodia5062@gmail.com',
    supportPhone: '8979697810',
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-serif text-[#1e1e1e]">Store Settings</h2>
        <p className="text-xs text-[#5c5852]">Configure shipping thresholds, tax settings, and store identity.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 rounded-xl border border-[#1e1e1e]/8 space-y-4">
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Store Name</label>
          <input
            type="text"
            value={settings.storeName}
            onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          />
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-[#5c5852] mb-1">Free Shipping Above (₹)</label>
            <input
              type="number"
              value={settings.freeShippingThreshold}
              onChange={(e) => setSettings({ ...settings, freeShippingThreshold: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-[#5c5852] mb-1">Default Shipping Fee (₹)</label>
            <input
              type="number"
              value={settings.defaultShippingFee}
              onChange={(e) => setSettings({ ...settings, defaultShippingFee: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-[#5c5852] mb-1">GST Rate (%)</label>
            <input
              type="number"
              value={settings.gstRatePercent}
              onChange={(e) => setSettings({ ...settings, gstRatePercent: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Support Email</label>
          <input
            type="email"
            value={settings.supportEmail}
            onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          />
        </div>
        <div className="flex items-center justify-between pt-2">
          {saved ? <span className="text-xs text-emerald-700">Settings saved!</span> : <span />}
          <Button type="submit" variant="primary">Save Settings</Button>
        </div>
      </form>
    </div>
  );
}
