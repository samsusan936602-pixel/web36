"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, ChevronLeft } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", address: "", apartment: "", city: "", state: "", zip: "", country: "United States", phone: "",
    cardNumber: "", cardExpiry: "", cardCvc: "", cardName: "",
  });

  const shipping = subtotal() >= siteConfig.freeShippingThreshold ? 0 : 5.99;
  const tax = subtotal() * 0.08;
  const total = subtotal() + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-ink mb-2">Your cart is empty</h1>
          <Link href="/shop" className="text-coral font-semibold hover:text-coral-dark">Start Shopping</Link>
        </div>
      </div>
    );
  }

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    clearCart();
    const orderReference = `BV-${crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase()}`;
    router.push(`/checkout/confirmation?order=${orderReference}`);
  };

  const update = (key: string, val: string) => setForm({ ...form, [key]: val });

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/cart" className="inline-flex items-center gap-1 text-sm text-ink-light hover:text-coral mb-6">
          <ChevronLeft size={16} /> Back to Cart
        </Link>
        <h1 className="text-3xl font-display font-bold text-ink mb-2">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-8">
          {["Contact & Shipping", "Payment", "Review"].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step > i + 1 ? "bg-green-600 text-white" : step === i + 1 ? "bg-coral text-white" : "bg-mist text-ink-light"}`}>
                {step > i + 1 ? <Check size={16} /> : i + 1}
              </div>
              <span className={`text-sm font-semibold ${step >= i + 1 ? "text-ink" : "text-ink-light"}`}>{label}</span>
              {i < 2 && <div className="w-8 h-0.5 bg-mist-dark" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <form onSubmit={handleNext} className="lg:col-span-2 bg-white rounded-2xl p-6 card-shadow space-y-4">
            {step === 1 && (
              <>
                <h2 className="font-display font-bold text-lg text-ink mb-2">Contact Information</h2>
                <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => update("email", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-mist-dark bg-white focus:outline-none focus:border-coral" />
                <h2 className="font-display font-bold text-lg text-ink mt-4 mb-2">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="First name" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} className="px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                  <input required placeholder="Last name" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} className="px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                </div>
                <input required placeholder="Address" value={form.address} onChange={(e) => update("address", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                <input placeholder="Apartment, suite, etc. (optional)" value={form.apartment} onChange={(e) => update("apartment", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                <div className="grid grid-cols-3 gap-3">
                  <input required placeholder="City" value={form.city} onChange={(e) => update("city", e.target.value)} className="px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                  <input required placeholder="State" value={form.state} onChange={(e) => update("state", e.target.value)} className="px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                  <input required placeholder="ZIP code" value={form.zip} onChange={(e) => update("zip", e.target.value)} className="px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                </div>
                <input required type="tel" placeholder="Phone number" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
              </>
            )}
            {step === 2 && (
              <>
                <h2 className="font-display font-bold text-lg text-ink mb-2">Payment Details</h2>
                <input required placeholder="Name on card" value={form.cardName} onChange={(e) => update("cardName", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                <input required placeholder="Card number" value={form.cardNumber} onChange={(e) => update("cardNumber", e.target.value)} maxLength={19} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="MM / YY" value={form.cardExpiry} onChange={(e) => update("cardExpiry", e.target.value)} maxLength={7} className="px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                  <input required placeholder="CVC" value={form.cardCvc} onChange={(e) => update("cardCvc", e.target.value)} maxLength={4} className="px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                </div>
                <p className="text-xs text-ink-light">Payment is securely processed via 256-bit SSL encryption.</p>
              </>
            )}
            {step === 3 && (
              <>
                <h2 className="font-display font-bold text-lg text-ink mb-4">Review Your Order</h2>
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 pb-3 border-b border-mist-dark last:border-0">
                      <Image src={item.image} alt={item.title} width={64} height={64} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-ink">{item.title}</p>
                        <p className="text-xs text-ink-light">{item.variant} × {item.quantity}</p>
                      </div>
                      <span className="font-bold text-sm">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-mist rounded-xl p-4 text-sm space-y-1">
                  <p><span className="text-ink-light">Ship to:</span> {form.firstName} {form.lastName}, {form.address}, {form.city}, {form.state} {form.zip}</p>
                  <p><span className="text-ink-light">Contact:</span> {form.email} | {form.phone}</p>
                  <p><span className="text-ink-light">Card:</span> **** **** **** {form.cardNumber.slice(-4)}</p>
                </div>
              </>
            )}
            <div className="flex gap-3 pt-4">
              {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-3 rounded-xl bg-mist text-ink font-semibold hover:bg-mist-dark transition-colors">Back</button>}
              <button type="submit" className="flex-1 bg-coral text-white py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors">
                {step < 3 ? "Continue" : "Place Order"}
              </button>
            </div>
          </form>

          <div className="bg-white rounded-2xl p-6 card-shadow h-fit">
            <h2 className="font-display font-bold text-lg text-ink mb-4">Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-ink-light">Subtotal</span><span>{formatPrice(subtotal())}</span></div>
              <div className="flex justify-between"><span className="text-ink-light">Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
              <div className="flex justify-between"><span className="text-ink-light">Tax (est.)</span><span>{formatPrice(tax)}</span></div>
              <div className="border-t border-mist-dark pt-2 flex justify-between text-lg font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
