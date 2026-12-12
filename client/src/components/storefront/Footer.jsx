import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#1e1e1e] text-[#faf8f5] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-xl font-serif tracking-[0.2em] uppercase mb-3">Pakshi</h3>
          <p className="text-sm text-[#faf8f5]/70 leading-relaxed">
            Handcrafted artificial &amp; demi-fine jewellery designed for modern Indian celebrations.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#c9a96e] mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-[#faf8f5]/75">
            <li><Link href="/products?category=earrings" className="hover:text-[#c9a96e]">Earrings</Link></li>
            <li><Link href="/products?category=necklaces" className="hover:text-[#c9a96e]">Necklaces</Link></li>
            <li><Link href="/products?category=rings" className="hover:text-[#c9a96e]">Rings</Link></li>
            <li><Link href="/products?category=bangles" className="hover:text-[#c9a96e]">Bangles</Link></li>
            <li><Link href="/products?category=jewellery-sets" className="hover:text-[#c9a96e]">Jewellery Sets</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#c9a96e] mb-4">Customer Care</h4>
          <ul className="space-y-2 text-sm text-[#faf8f5]/75">
            <li><Link href="/contact" className="hover:text-[#c9a96e]">Raise a Query / Contact</Link></li>
            <li><Link href="/account" className="hover:text-[#c9a96e]">My Account</Link></li>
            <li><Link href="/wishlist" className="hover:text-[#c9a96e]">Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-[#c9a96e]">Shopping Bag</Link></li>
            <li><a href="mailto:yashsisodia5062@gmail.com" className="hover:text-[#c9a96e]">yashsisodia5062@gmail.com</a></li>
            <li><a href="tel:+918979697810" className="hover:text-[#c9a96e]">+91 8979697810</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#c9a96e] mb-4">Newsletter</h4>
          <p className="text-sm text-[#faf8f5]/70 mb-3">
            Receive early access to festive collections and exclusive offers.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              aria-label="Newsletter email"
              className="w-full px-3 py-2 text-sm bg-[#faf8f5]/10 border border-[#faf8f5]/20 rounded-md text-[#faf8f5] placeholder:text-[#faf8f5]/40 focus:outline-none focus:border-[#c9a96e]"
            />
            <button
              type="button"
              className="px-4 py-2 text-sm bg-[#c9a96e] text-[#1e1e1e] font-medium rounded-md hover:bg-[#b89558] transition-colors"
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[#faf8f5]/10 py-5 px-4 text-center text-xs text-[#faf8f5]/50">
        © {new Date().getFullYear()} Pakshi Jewellery. All rights reserved. Prices inclusive of applicable taxes.
      </div>
    </footer>
  );
}
