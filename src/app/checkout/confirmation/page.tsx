"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";

function ConfirmationDetails() {
  const orderNumber = useSearchParams().get("order") ?? "Processing";

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12">
      <div className="max-w-md mx-auto text-center px-4">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} className="text-green-600" />
        </div>
        <h1 className="text-3xl font-display font-bold text-ink mb-2">Order Confirmed!</h1>
        <p className="text-ink-light mb-4">Thank you for your purchase. A confirmation email has been sent.</p>
        <div className="bg-white rounded-2xl p-6 card-shadow mb-6">
          <p className="text-sm text-ink-light">Order Number</p>
          <p className="text-2xl font-display font-bold text-ink">{orderNumber}</p>
        </div>
        <p className="text-sm text-ink-light mb-6">Estimated delivery: 3-5 business days</p>
        <Link href="/shop" className="inline-block bg-coral text-white px-8 py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmationDetails />
    </Suspense>
  );
}
