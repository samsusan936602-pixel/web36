"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { navLinks, siteConfig } from "@/config/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const count = useCartStore((s) => s.count());
  const openCart = useCartStore((s) => s.openCart);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const keyword = query.trim();
    router.push(keyword ? `/shop?q=${encodeURIComponent(keyword)}` : "/shop");
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-display font-bold text-white tracking-tight">
              {siteConfig.name}
              <span className="text-gold">.</span>
            </Link>
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/80 hover:text-gold transition-colors duration-200 font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <div className="relative group">
                <button className="text-sm text-white/80 hover:text-gold transition-colors duration-200 font-medium">
                  Categories
                </button>
                <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 origin-top">
                  {navLinks.slice(4, -2).map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-ink hover:bg-mist hover:text-coral transition-colors first:rounded-t-xl last:rounded-b-xl"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/about" className="text-sm text-white/80 hover:text-gold transition-colors duration-200 font-medium">About</Link>
              <Link href="/contact" className="text-sm text-white/80 hover:text-gold transition-colors duration-200 font-medium">Contact</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:block text-white/80 hover:text-gold transition-colors"
              aria-label="Search products"
            >
              <Search size={20} />
            </button>
            <div className="hidden sm:flex items-center gap-3 text-sm font-medium">
              <Link href="/auth/login" className="text-white/80 hover:text-gold transition-colors">Log in</Link>
              <Link href="/auth/register" className="rounded-lg border border-white/25 px-3 py-1.5 text-white hover:border-gold hover:text-gold transition-colors">Sign up</Link>
            </div>
            <button
              onClick={openCart}
              className="relative text-white/90 hover:text-gold transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag size={22} />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-coral text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-white/80 hover:text-gold transition-colors py-1"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/about" onClick={() => setMobileOpen(false)} className="text-sm text-white/80 hover:text-gold transition-colors py-1">About</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="text-sm text-white/80 hover:text-gold transition-colors py-1">Contact</Link>
              <div className="flex items-center gap-3 border-t border-white/10 pt-3 mt-1">
                <button
                  type="button"
                  onClick={() => { setMobileOpen(false); setSearchOpen(true); }}
                  className="text-sm text-white/80 hover:text-gold transition-colors"
                  aria-label="Search products"
                >
                  Search products
                </button>
                <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="text-sm text-white/80 hover:text-gold transition-colors">Log in</Link>
                <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="text-sm text-gold hover:text-white transition-colors">Sign up</Link>
              </div>
            </div>
          </nav>
        )}

        {searchOpen && (
          <div className="border-t border-white/10 py-3">
            <form onSubmit={submitSearch} className="flex items-center gap-2">
              <label htmlFor="header-search" className="sr-only">Search products</label>
              <Search size={18} className="text-white/60 shrink-0" aria-hidden="true" />
              <input
                id="header-search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search clippers, capes, organizers…"
                className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/45 outline-none"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="p-1 text-white/70 hover:text-gold" aria-label="Close search">
                <X size={19} />
              </button>
              <button type="submit" className="rounded-lg bg-gold px-3 py-1.5 text-sm font-semibold text-ink hover:bg-gold-light transition-colors">
                Search
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
