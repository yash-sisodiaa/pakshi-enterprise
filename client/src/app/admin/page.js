'use client';

import { useEffect, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/api/admin/overview`, { credentials: 'include' })
      .then(async (res) => {
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || `HTTP ${res.status}`);
        }
        return res.json();
      })
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  const metrics = data?.metrics || {
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    pendingOrders: 0,
    processingOrders: 0,
    shippedOrders: 0,
    deliveredOrders: 0,
    cancelledOrders: 0,
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-serif text-[#1e1e1e]">Dashboard Overview</h2>
        <p className="text-xs text-[#5c5852] mt-1">
          Live store metrics from PostgreSQL via Express API.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-sm">
          Admin API status: {error}. Sign in as Owner/Admin/Staff with a connected database to view live metrics.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `₹${metrics.totalRevenue.toLocaleString('en-IN')}` },
          { label: 'Total Orders', value: metrics.totalOrders },
          { label: 'Total Customers', value: metrics.totalCustomers },
          { label: 'Total Products', value: metrics.totalProducts },
        ].map((card) => (
          <div key={card.label} className="bg-white p-5 rounded-xl border border-[#1e1e1e]/8">
            <p className="text-xs uppercase tracking-wider text-[#5c5852]">{card.label}</p>
            <p className="text-2xl font-semibold text-[#1e1e1e] mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Pending', value: metrics.pendingOrders },
          { label: 'Processing', value: metrics.processingOrders },
          { label: 'Shipped', value: metrics.shippedOrders },
          { label: 'Delivered', value: metrics.deliveredOrders },
          { label: 'Cancelled', value: metrics.cancelledOrders },
        ].map((s) => (
          <div key={s.label} className="bg-[#efeae2]/50 p-4 rounded-lg text-center">
            <p className="text-xs text-[#5c5852]">{s.label}</p>
            <p className="text-lg font-semibold text-[#1e1e1e] mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-[#1e1e1e]/8">
          <h3 className="font-serif text-lg mb-3">Low-Stock Alerts</h3>
          {data?.lowStockProducts?.length ? (
            <ul className="divide-y divide-[#1e1e1e]/8 text-sm">
              {data.lowStockProducts.map((item) => (
                <li key={item.id} className="py-2 flex justify-between">
                  <span>{item.productName} ({item.variantName})</span>
                  <span className="font-medium text-red-600">{item.quantity} left</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#5c5852]">No low-stock alerts.</p>
          )}
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#1e1e1e]/8">
          <h3 className="font-serif text-lg mb-3">Recent Orders</h3>
          {data?.recentOrders?.length ? (
            <ul className="divide-y divide-[#1e1e1e]/8 text-sm">
              {data.recentOrders.map((o) => (
                <li key={o.id} className="py-2 flex justify-between">
                  <span>#{o.orderNumber} · {o.customerName}</span>
                  <span className="font-medium">₹{Number(o.grandTotal).toLocaleString('en-IN')}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#5c5852]">No recent orders found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
