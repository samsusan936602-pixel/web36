"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
import { useToast } from "@/components/ui/ToastProvider";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToast();
  const discount = calculateDiscount(product.price, product.compareAtPrice);
  const firstAvailable = product.variants.find((v) => v.available) || product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstAvailable) return;
    addItem({
      id: `${product.id}-${firstAvailable.id}-${Date.now()}`,
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: firstAvailable.price,
      image: product.images[0],
      variant: firstAvailable.title,
      variantId: firstAvailable.id,
      quantity: 1,
    });
    showToast(`${product.title} added to cart`);
  };

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-mist card-shadow card-shadow-hover transition-all duration-300">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-coral text-white text-xs font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}
        </div>
        <div className="p-4">
          <h3 className="text-sm font-semibold text-ink line-clamp-2 mb-1 group-hover:text-coral transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-ink">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-ink-light line-through">{formatPrice(product.compareAtPrice)}</span>
              )}
            </div>
            <button
              onClick={handleQuickAdd}
              className="bg-ink text-white p-2 rounded-lg hover:bg-coral transition-colors"
              aria-label="Add to cart"
            >
              <ShoppingBag size={16} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
