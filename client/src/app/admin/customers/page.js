'use client';

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif text-[#1e1e1e]">Customer Management</h2>
        <p className="text-xs text-[#5c5852]">View registered customers, order history, and account status.</p>
      </div>
      <div className="bg-white rounded-xl border border-[#1e1e1e]/8 p-8 text-center">
        <p className="text-sm text-[#5c5852]">
          Registered customers from PostgreSQL will appear here once database is connected.
        </p>
      </div>
    </div>
  );
}
