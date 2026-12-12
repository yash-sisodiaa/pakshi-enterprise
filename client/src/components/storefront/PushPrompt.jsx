'use client';

import { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';

export function PushPrompt() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator)) {
      return;
    }
    if (Notification.permission === 'default' && !localStorage.getItem('pakshi_push_dismissed')) {
      setVisible(true);
    }
  }, []);

  const handleEnable = async () => {
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        await navigator.serviceWorker.register('/sw.js');
      }
    } catch {
      // ignore unsupported browser push errors
    } finally {
      setVisible(false);
    }
  };

  const handleDismiss = () => {
    localStorage.setItem('pakshi_push_dismissed', '1');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm bg-[#1e1e1e] text-[#faf8f5] p-4 rounded-xl shadow-xl border border-[#c9a96e]/30 flex items-start gap-3">
      <Bell className="w-5 h-5 text-[#c9a96e] shrink-0 mt-0.5" />
      <div className="flex-1 text-xs">
        <p className="font-medium text-sm mb-1">Get Festive &amp; Order Updates</p>
        <p className="text-[#faf8f5]/75 mb-3">
          Turn on browser notifications for new launches and order alerts.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleEnable}
            className="px-3 py-1.5 rounded-md bg-[#c9a96e] text-[#1e1e1e] font-medium hover:bg-[#b89558]"
          >
            Allow
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="px-3 py-1.5 rounded-md border border-white/20 text-[#faf8f5]/80 hover:text-white"
          >
            Not Now
          </button>
        </div>
      </div>
      <button type="button" onClick={handleDismiss} aria-label="Close" className="text-[#faf8f5]/60 hover:text-white">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
