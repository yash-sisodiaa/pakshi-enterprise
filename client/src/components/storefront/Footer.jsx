import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#113832] text-[#faf7f2] border-t border-[#b89146]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <span className="block text-3xl font-serif tracking-[0.22em] uppercase text-[#e6d5b1]">
                Pakshi
              </span>
              <span className="block text-[10px] uppercase tracking-[0.38em] text-[#b89146]">
                Atelier
              </span>
            </div>
            <p className="text-xs text-[#faf7f2]/75 leading-relaxed max-w-xs">
              Handcrafted 22K gold-plated kundan, polki, and anti-tarnish demi-fine jewellery — celebrating timeless Indian artistry.
            </p>
          </div>

          {/* Client Care */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#e6d5b1] font-semibold mb-4">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-xs text-[#faf7f2]/80">
              <li>
                <Link href="/orders" className="hover:text-[#e6d5b1] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e6d5b1] transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e6d5b1] transition-colors">
                  Returns &amp; Care
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e6d5b1] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Concierge */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#e6d5b1] font-semibold mb-4">
              Atelier Concierge
            </h3>
            <div className="space-y-2.5 text-xs text-[#faf7f2]/80">
              <p>Mon – Sat · 10:30 AM – 6:00 PM IST</p>
              <p>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#e6d5b1] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Styling Concierge
                </a>
              </p>
              <p>
                <Link href="/contact" className="hover:text-[#e6d5b1] transition-colors">
                  Book a Bridal Consultation →
                </Link>
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#e6d5b1] font-semibold mb-4">
              Join The Atelier
            </h3>
            <p className="text-xs text-[#faf7f2]/75 mb-3">
              Receive early invitations to festive drops &amp; limited editions.
            </p>
            <form className="flex rounded-full overflow-hidden border border-[#b89146]/50 bg-[#0b2823]">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2.5 text-xs bg-transparent text-white placeholder:text-[#faf7f2]/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="px-4 py-2.5 bg-[#b89146] text-[#113832] hover:bg-[#e6d5b1] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#b89146]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#faf7f2]/65">
          <p>© {new Date().getFullYear()} Pakshi Enterprise. All rights reserved.</p>
          <p>Crafted with pride in India</p>
        </div>
      </div>
    </footer>
  );
}
