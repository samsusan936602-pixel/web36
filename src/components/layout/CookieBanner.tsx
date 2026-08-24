"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const consentEvent = "barbervault-cookie-consent";
const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener(consentEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(consentEvent, callback);
  };
};
const getConsent = () => localStorage.getItem("cookie-consent");
const getServerConsent = () => "accepted";

export default function CookieBanner() {
  const consent = useSyncExternalStore(subscribe, getConsent, getServerConsent);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    window.dispatchEvent(new Event(consentEvent));
  };

  if (consent) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[90] bg-ink text-white p-4 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-white/80">
          We use cookies to improve your experience. By continuing to browse, you agree to our{" "}
          <Link href="/policies/cookies" className="text-gold underline">Cookie Policy</Link>.
        </p>
        <button
          onClick={handleAccept}
          className="bg-gold text-ink px-6 py-2 rounded-lg font-semibold text-sm hover:bg-gold-dark transition-colors whitespace-nowrap"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
