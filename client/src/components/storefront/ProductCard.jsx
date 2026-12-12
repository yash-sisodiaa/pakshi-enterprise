'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { getDiscountPercent } from '@/services/catalog';

export function ProductCard({ product, onToggleWishlist, isWishlisted = false }) {
  const discount = getDiscountPercent(product.sellingPrice, product.originalPrice);

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden border border-[#1e1e1e]/8 hover:shadow-md transition-shadow">
      <Link href={`/products/${product.slug}`} className="block relative aspect-[4/5] bg-[#efeae2]/50 overflow-hidden">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-[#1e1e1e] text-[#faf8f5] text-[11px] font-medium px-2 py-0.5 rounded">
            -{discount}%
          </span>
        )}
        {!product.inStock && (
          <span className="absolute bottom-3 left-3 bg-white/90 text-[#1e1e1e] text-[11px] font-medium px-2 py-0.5 rounded">
            Out of Stock
          </span>
        )}
      </Link>

      {onToggleWishlist && (
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={`Toggle wishlist for ${product.name}`}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#1e1e1e] hover:text-[#a8874c] shadow-sm transition-colors"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#a8874c] text-[#a8874c]' : ''}`} />
        </button>
      )}

      <div className="p-4">
        <p className="text-[11px] uppercase tracking-wider text-[#a8874c] mb-1">
          {product.categoryName}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-[#1e1e1e] line-clamp-1 group-hover:text-[#a8874c] transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-[#1e1e1e]">
            ₹{product.sellingPrice.toLocaleString('en-IN')}
          </span>
          {product.originalPrice > product.sellingPrice && (
            <span className="text-xs text-[#5c5852] line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
