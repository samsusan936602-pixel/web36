"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, remainingForFreeShipping, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto text-mist-dark mb-4" />
          <h1 className="text-2xl font-display font-bold text-ink mb-2">Your cart is empty</h1>
          <p className="text-ink-light mb-6">Looks like you haven&apos;t added anything yet.</p>
          <Link href="/shop" className="inline-block bg-coral text-white px-8 py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const shipping = subtotal() >= siteConfig.freeShippingThreshold ? 0 : 5.99;
  const total = subtotal() + shipping;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">Shopping Cart</h1>

        {remainingForFreeShipping() > 0 && (
          <div className="bg-mist rounded-xl p-4 mb-6">
            <p className="text-sm text-ink text-center">
              Add <span className="font-bold text-coral">{formatPrice(remainingForFreeShipping())}</span> more to get free shipping!
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 bg-white rounded-2xl p-4 card-shadow">
                <Link href={`/product/${item.slug}`} className="shrink-0">
                  <Image src={item.image} alt={item.title} width={96} height={96} className="w-24 h-24 rounded-xl object-cover" />
                </Link>
                <div className="flex-1">
                  <Link href={`/product/${item.slug}`} className="font-semibold text-ink hover:text-coral transition-colors">
                    {item.title}
                  </Link>
                  <p className="text-sm text-ink-light">{item.variant}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full bg-mist flex items-center justify-center hover:bg-mist-dark">
                        <Minus size={14} />
                      </button>
                      <span className="font-semibold w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full bg-mist flex items-center justify-center hover:bg-mist-dark">
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-ink">{formatPrice(item.price * item.quantity)}</span>
                      <button onClick={() => removeItem(item.id)} className="text-ink-light hover:text-coral">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <button onClick={clearCart} className="text-sm text-ink-light hover:text-coral transition-colors">Clear cart</button>
          </div>

          <div className="bg-white rounded-2xl p-6 card-shadow h-fit">
            <h2 className="font-display font-bold text-lg text-ink mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-ink-light">Subtotal</span><span className="font-semibold">{formatPrice(subtotal())}</span></div>
              <div className="flex justify-between"><span className="text-ink-light">Shipping</span><span className="font-semibold">{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
              <div className="border-t border-mist-dark pt-3 flex justify-between text-lg"><span className="font-bold text-ink">Total</span><span className="font-bold text-ink">{formatPrice(total)}</span></div>
            </div>
            <Link href="/checkout" className="block mt-6 bg-coral text-white text-center py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors">
              Proceed to Checkout <ArrowRight size={16} className="inline" />
            </Link>
            <Link href="/shop" className="block mt-3 text-center text-sm text-ink-light hover:text-ink">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
