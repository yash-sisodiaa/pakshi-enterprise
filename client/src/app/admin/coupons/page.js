'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState([
    { id: 'c1', code: 'PAKSHI10', discountType: 'PERCENTAGE', discountValue: 10, minOrderValue: 999, isActive: true },
  ]);
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('PERCENTAGE');
  const [discountValue, setDiscountValue] = useState('');
  const [minOrderValue, setMinOrderValue] = useState('0');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!code || !discountValue) return;
    setCoupons([
      {
        id: `c-${Date.now()}`,
        code: code.toUpperCase().trim(),
        discountType,
        discountValue: Number(discountValue),
        minOrderValue: Number(minOrderValue || 0),
        isActive: true,
      },
      ...coupons,
    ]);
    setCode('');
    setDiscountValue('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif text-[#1e1e1e]">Coupon Management</h2>
        <p className="text-xs text-[#5c5852]">Create percentage or fixed INR discount codes validated server-side.</p>
      </div>

      <form onSubmit={handleAdd} className="bg-white p-5 rounded-xl border border-[#1e1e1e]/8 grid sm:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Code</label>
          <input
            type="text"
            placeholder="DIWALI15"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md uppercase"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Type</label>
          <select
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          >
            <option value="PERCENTAGE">Percentage (%)</option>
            <option value="FIXED">Fixed (₹)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Value</label>
          <input
            type="number"
            placeholder="15"
            value={discountValue}
            onChange={(e) => setDiscountValue(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-[#5c5852] mb-1">Min Order (₹)</label>
          <input
            type="number"
            value={minOrderValue}
            onChange={(e) => setMinOrderValue(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          />
        </div>
        <Button type="submit" variant="primary">Create Coupon</Button>
      </form>

      <div className="bg-white rounded-xl border border-[#1e1e1e]/8 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#efeae2]/60 text-xs uppercase text-[#5c5852]">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Discount</th>
              <th className="px-4 py-3">Min Order</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e1e1e]/8">
            {coupons.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-semibold">{c.code}</td>
                <td className="px-4 py-3">
                  {c.discountType === 'PERCENTAGE' ? `${c.discountValue}%` : `₹${c.discountValue}`}
                </td>
                <td className="px-4 py-3">₹{c.minOrderValue}</td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {c.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
