'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { SAMPLE_PRODUCTS, CATEGORIES } from '@/services/catalog';

export default function AdminProductsPage() {
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    sku: '',
    categorySlug: CATEGORIES[0].slug,
    sellingPrice: '',
    originalPrice: '',
    stock: '10',
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.name || !form.sku || !form.sellingPrice) return;
    const cat = CATEGORIES.find((c) => c.slug === form.categorySlug);
    const newItem = {
      id: `prod-${Date.now()}`,
      name: form.name,
      slug: form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      categorySlug: form.categorySlug,
      categoryName: cat?.name || 'Jewellery',
      sellingPrice: Number(form.sellingPrice),
      originalPrice: Number(form.originalPrice || form.sellingPrice),
      sku: form.sku,
      inStock: Number(form.stock) > 0,
      stock: Number(form.stock),
    };
    setProducts([newItem, ...products]);
    setForm({ name: '', sku: '', categorySlug: CATEGORIES[0].slug, sellingPrice: '', originalPrice: '', stock: '10' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif text-[#1e1e1e]">Products &amp; Inventory</h2>
          <p className="text-xs text-[#5c5852]">Manage catalogue, SKUs, pricing, and stock levels.</p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Product'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded-xl border border-[#1e1e1e]/10 grid sm:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            required
          />
          <input
            type="text"
            placeholder="SKU (e.g. PK-EAR-010)"
            value={form.sku}
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
            className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            required
          />
          <select
            value={form.categorySlug}
            onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
            className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Selling Price (₹)"
            value={form.sellingPrice}
            onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })}
            className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            required
          />
          <input
            type="number"
            placeholder="Original MRP (₹)"
            value={form.originalPrice}
            onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
            className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          />
          <input
            type="number"
            placeholder="Stock Qty"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          />
          <div className="sm:col-span-3 flex justify-end">
            <Button type="submit" variant="gold">Save Product</Button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border border-[#1e1e1e]/8 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#efeae2]/60 text-xs uppercase text-[#5c5852]">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e1e1e]/8">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-medium text-[#1e1e1e]">{p.name}</td>
                <td className="px-4 py-3 text-[#5c5852]">{p.sku}</td>
                <td className="px-4 py-3 text-[#5c5852]">{p.categoryName}</td>
                <td className="px-4 py-3">₹{p.sellingPrice.toLocaleString('en-IN')}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    p.stock > 5 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {p.stock} in stock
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
