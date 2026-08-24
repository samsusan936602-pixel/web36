"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // API endpoint: POST /api/contact
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-2">Contact Us</h1>
        <p className="text-ink-light mb-8">We&apos;re here to help. Send us a message and we&apos;ll get back to you within 24 hours.</p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <div>
              <h3 className="font-semibold text-ink text-sm uppercase tracking-wider mb-1">Email</h3>
              <p className="text-ink-light text-sm">{siteConfig.email}</p>
            </div>
            <div>
              <h3 className="font-semibold text-ink text-sm uppercase tracking-wider mb-1">Phone</h3>
              <p className="text-ink-light text-sm">{siteConfig.phone}</p>
            </div>
            <div>
              <h3 className="font-semibold text-ink text-sm uppercase tracking-wider mb-1">Address</h3>
              <p className="text-ink-light text-sm">{siteConfig.address.line1}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />{siteConfig.address.country}</p>
            </div>
            <div>
              <h3 className="font-semibold text-ink text-sm uppercase tracking-wider mb-1">Hours</h3>
              <p className="text-ink-light text-sm">Mon - Fri: 9am - 5pm EST</p>
            </div>
          </div>
          <div className="md:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-2xl p-8 card-shadow text-center">
                <h2 className="text-2xl font-display font-bold text-ink mb-2">Message Sent!</h2>
                <p className="text-ink-light">Thank you for reaching out. We&apos;ll respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 card-shadow space-y-4">
                <div>
                  <label className="text-sm font-semibold text-ink mb-1 block">Name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-ink mb-1 block">Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-ink mb-1 block">Subject</label>
                  <input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-ink mb-1 block">Message</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-mist-dark focus:outline-none focus:border-coral resize-none" />
                </div>
                <button type="submit" className="w-full bg-coral text-white py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
