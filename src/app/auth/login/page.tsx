"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // API endpoint: POST /api/auth/login
    setTimeout(() => { setLoading(false); router.push("/"); }, 1000);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12">
      <div className="max-w-md w-full mx-auto px-4">
        <h1 className="text-3xl font-display font-bold text-ink text-center mb-2">Welcome Back</h1>
        <p className="text-ink-light text-center mb-8">Sign in to your account</p>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 card-shadow space-y-4">
          <div>
            <label className="text-sm font-semibold text-ink mb-1 block">Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink mb-1 block">Password</label>
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-coral text-white py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors disabled:opacity-50">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <p className="text-center text-sm text-ink-light mt-4">
          Don&apos;t have an account? <Link href="/auth/register" className="text-coral font-semibold hover:text-coral-dark">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
