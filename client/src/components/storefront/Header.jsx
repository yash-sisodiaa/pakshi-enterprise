'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, User, Menu, X, Sparkles } from 'lucide-react';
import { CATEGORIES } from '@/services/catalog';
import { useCart } from '@/context/CartContext';

export function Header() {
  const { itemCount } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e7dfd3]">
      {/* Peacock Emerald Atelier Bar */}
      <div className="bg-[#113832] text-[#e6d5b1] text-[11px] py-2 px-4 text-center tracking-[0.16em] uppercase flex items-center justify-center gap-2">
        <Sparkles className="w-3 h-3 text-[#b89146] hidden sm:inline" />
        <span>Complimentary Insured Delivery Above ₹999 · Handcrafted in India</span>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 items-center h-20">
          {/* Left: Hamburger + Desktop Links */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              className="p-2 -ml-2 text-[#1c1917] hover:text-[#113832] transition-colors"
              onClick={() => setDrawerOpen(!drawerOpen)}
              aria-label="Toggle navigation drawer"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.14em] text-[#1c1917]/80">
              <Link href="/products" className="hover:text-[#113832] transition-colors">
                Collections
              </Link>
              {CATEGORIES.slice(0, 3).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="hover:text-[#113832] transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Pakshi Atelier Emblem */}
          <div className="flex justify-center">
            <Link href="/" className="text-center group">
              <span className="block text-2xl sm:text-3xl font-serif tracking-[0.24em] uppercase text-[#1c1917] group-hover:text-[#113832] transition-colors">
                Pakshi
              </span>
              <span className="block text-[9px] uppercase tracking-[0.38em] text-[#b89146] -mt-0.5">
                Atelier
              </span>
            </Link>
          </div>

          {/* Right: Search, Account, Wishlist, Bag */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="p-2 text-[#1c1917] hover:text-[#113832] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/account"
              aria-label="Account"
              className="p-2 text-[#1c1917] hover:text-[#113832] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="hidden sm:inline-flex p-2 text-[#1c1917] hover:text-[#113832] transition-colors"
            >
              <Heart className="w-5 h-5" />
            </Link>
            <Link
              href="/cart"
              aria-label="Shopping Bag"
              className="relative p-2 text-[#1c1917] hover:text-[#113832] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#113832] text-[#e6d5b1] text-[10px] font-semibold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="pb-4 pt-1 border-t border-[#e7dfd3]">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto relative flex items-center">
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search kundan chandbalis, polki chokers, temple cuffs..."
                className="w-full pl-4 pr-10 py-2.5 text-sm bg-[#fffdf9] border border-[#e7dfd3] rounded-full focus:outline-none focus:border-[#b89146]"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-3.5 text-[#6e655d] hover:text-[#113832]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Atelier Navigation Drawer */}
      {drawerOpen && (
        <div className="border-t border-[#e7dfd3] bg-[#fffdf9] px-6 py-6 shadow-xl">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <p className="atelier-kicker">Explore The Atelier</p>
              <Link
                href="/orders"
                onClick={() => setDrawerOpen(false)}
                className="text-xs text-[#113832] underline underline-offset-4"
              >
                Track Order
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  onClick={() => setDrawerOpen(false)}
                  className="p-3 rounded-lg bg-[#faf7f2] border border-[#e7dfd3] hover:border-[#b89146] transition-colors"
                >
                  <p className="font-serif text-base text-[#1c1917]">{cat.name}</p>
                  <p className="text-[11px] text-[#6e655d] mt-0.5 line-clamp-1">{cat.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
