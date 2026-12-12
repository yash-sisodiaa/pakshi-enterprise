import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  LayoutDashboard,
  Gem,
  ShoppingBag,
  Tag,
  Sparkles,
  Users,
  Settings,
  ArrowLeft,
} from 'lucide-react';
import { auth } from '@server/lib/auth';
import { hasPermission } from '@server/lib/rbac';

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products & Inventory', icon: Gem },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/coupons', label: 'Coupons', icon: Tag },
  { href: '/admin/campaigns', label: 'Festival Campaigns', icon: Sparkles },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/settings', label: 'Store Settings', icon: Settings },
];

export default async function AdminLayout({ children }) {
  let session = null;
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    });
  } catch {
    session = null;
  }

  if (!session?.user) {
    redirect('/admin-login');
  }

  if (!hasPermission(session.user, 'admin:access')) {
    redirect('/');
  }

  return (
    <div className="min-h-screen flex bg-[#faf8f5]">
      <aside className="w-64 bg-[#1e1e1e] text-[#faf8f5] hidden md:flex flex-col">
        <div className="p-6 border-b border-white/10">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a96e]">Admin Portal</p>
          <h2 className="font-serif text-2xl tracking-wider uppercase mt-1">Pakshi</h2>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#faf8f5]/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              <item.icon className="w-4 h-4 text-[#c9a96e]" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-[#c9a96e] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Storefront
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-[#1e1e1e]/10 px-6 py-4 flex items-center justify-between">
          <h1 className="font-serif text-xl text-[#1e1e1e]">Pakshi Operations</h1>
          <span className="text-xs px-2.5 py-1 rounded-full bg-[#efeae2] text-[#a8874c] font-medium">
            {session.user.role} · {session.user.email}
          </span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
