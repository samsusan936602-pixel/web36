"use client";

import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { useEffect } from "react";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, freeShippingProgress, remainingForFreeShipping } = useCartStore();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeCart} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[70vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-mist-dark">
          <h2 className="font-display text-lg font-bold text-ink flex items-center gap-2">
            <ShoppingBag size={20} /> Your Cart
          </h2>
          <button onClick={closeCart} className="text-ink-light hover:text-coral transition-colors">
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="p-8 text-center flex-1">
            <p className="text-ink-light mb-4">Your cart is empty.</p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="inline-block bg-coral text-white px-6 py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {remainingForFreeShipping() > 0 ? (
                <div className="bg-mist rounded-lg p-3 text-sm text-center">
                  <p className="text-ink">Add <span className="font-bold text-coral">{formatPrice(remainingForFreeShipping())}</span> more for free shipping!</p>
                  <div className="mt-2 h-2 bg-mist-dark rounded-full overflow-hidden">
                    <div className="h-full bg-coral rounded-full transition-all duration-300" style={{ width: `${freeShippingProgress()}%` }} />
                  </div>
                </div>
              ) : (
                <div className="bg-green-50 rounded-lg p-3 text-sm text-center text-green-700 font-semibold">
                  You&apos;ve unlocked free shipping!
                </div>
              )}

              {items.map((item) => (
                <div key={item.id} className="flex gap-3 pb-4 border-b border-mist-dark last:border-0">
                  <Link href={`/product/${item.slug}`} onClick={closeCart} className="shrink-0">
                    <Image src={item.image} alt={item.title} width={64} height={64} className="w-16 h-16 rounded-lg object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.slug}`} onClick={closeCart} className="text-sm font-semibold text-ink hover:text-coral transition-colors line-clamp-1">
                      {item.title}
                    </Link>
                    <p className="text-xs text-ink-light">{item.variant}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full bg-mist flex items-center justify-center hover:bg-mist-dark transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full bg-mist flex items-center justify-center hover:bg-mist-dark transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-ink">{formatPrice(item.price * item.quantity)}</span>
                        <button onClick={() => removeItem(item.id)} className="text-ink-light hover:text-coral transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-mist-dark p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-light">Subtotal</span>
                <span className="text-lg font-bold text-ink">{formatPrice(subtotal())}</span>
              </div>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="block w-full bg-coral text-white text-center py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors"
              >
                Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className="block w-full text-center text-sm text-ink-light hover:text-ink transition-colors"
              >
                View Full Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
