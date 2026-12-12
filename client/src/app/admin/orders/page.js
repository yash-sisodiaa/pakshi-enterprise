'use client';

import { useState } from 'react';

const ORDER_STATUSES = [
  'PENDING_PAYMENT',
  'PAID',
  'PROCESSING',
  'READY_TO_SHIP',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
  'RETURN_REQUESTED',
  'RETURNED',
  'REFUND_INITIATED',
  'REFUNDED',
];

export default function AdminOrdersPage() {
  const [filter, setFilter] = useState('ALL');
  const [orders] = useState([]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-serif text-[#1e1e1e]">Order Management</h2>
          <p className="text-xs text-[#5c5852]">Track prepaid orders, shipments, returns, and refunds.</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-[#1e1e1e]/20 rounded-md"
        >
          <option value="ALL">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-[#1e1e1e]/8 p-8 text-center">
        {orders.length === 0 ? (
          <p className="text-sm text-[#5c5852]">
            No orders yet. Orders placed via Razorpay checkout will appear here automatically.
          </p>
        ) : null}
      </div>
    </div>
  );
}
