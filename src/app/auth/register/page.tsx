"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match"); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setError("");
    setLoading(true);
    // API endpoint: POST /api/auth/register
    setTimeout(() => { setLoading(false); router.push("/"); }, 1000);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12">
      <div className="max-w-md w-full mx-auto px-4">
        <h1 className="text-3xl font-display font-bold text-ink text-center mb-2">Create Account</h1>
        <p className="text-ink-light text-center mb-8">Join the BarberVault community</p>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 card-shadow space-y-4">
          <div>
            <label className="text-sm font-semibold text-ink mb-1 block">Full Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink mb-1 block">Email</label>
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink mb-1 block">Password</label>
            <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink mb-1 block">Confirm Password</label>
            <input required type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} placeholder="Re-enter password" className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-coral text-white py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors disabled:opacity-50">
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>
        <p className="text-center text-sm text-ink-light mt-4">
          Already have an account? <Link href="/auth/login" className="text-coral font-semibold hover:text-coral-dark">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
