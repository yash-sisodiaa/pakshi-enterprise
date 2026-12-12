'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { CATEGORIES } from '@/services/catalog';
import { useCart } from '@/context/CartContext';

export function Header() {
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#faf8f5]/95 backdrop-blur border-b border-[#1e1e1e]/10">
      {/* Announcement Bar */}
      <div className="bg-[#1e1e1e] text-[#faf8f5] text-xs py-2 px-4 text-center tracking-wide">
        Complimentary Shipping across India on orders above ₹999 · Prepaid Orders Only
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-[#1e1e1e]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-serif tracking-[0.2em] uppercase text-[#1e1e1e]">
              Pakshi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm text-[#1e1e1e]/80">
            <Link href="/products" className="hover:text-[#a8874c] transition-colors">
              All Jewellery
            </Link>
            {CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="hover:text-[#a8874c] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Search & Icons */}
          <div className="flex items-center gap-3">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jewellery..."
                className="w-48 lg:w-56 pl-3 pr-8 py-1.5 text-sm bg-[#efeae2]/60 border border-[#1e1e1e]/15 rounded-full focus:outline-none focus:border-[#c9a96e]"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-2.5 text-[#5c5852] hover:text-[#1e1e1e]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            <Link
              href="/account"
              aria-label="Account"
              className="p-2 text-[#1e1e1e] hover:text-[#a8874c] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="p-2 text-[#1e1e1e] hover:text-[#a8874c] transition-colors"
            >
              <Heart className="w-5 h-5" />
            </Link>
            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="relative p-2 text-[#1e1e1e] hover:text-[#a8874c] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#c9a96e] text-[#1e1e1e] text-[10px] font-semibold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1e1e1e]/10 bg-[#faf8f5] px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="flex items-center relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jewellery..."
              className="w-full pl-3 pr-8 py-2 text-sm bg-[#efeae2]/60 border border-[#1e1e1e]/15 rounded-md"
            />
            <button type="submit" aria-label="Search" className="absolute right-3 text-[#5c5852]">
              <Search className="w-4 h-4" />
            </button>
          </form>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="text-sm py-1.5 text-[#1e1e1e] font-medium"
            >
              All Jewellery
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="text-sm py-1.5 text-[#5c5852]"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
