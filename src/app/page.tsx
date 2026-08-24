"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Lock } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/lib/data/products";
import { productCategories, siteConfig } from "@/config/site";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(8);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-ink">
        <Image
          src="/images/campaign/hero-barbershop.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/35" aria-hidden="true" />
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <div className="absolute top-20 left-10 w-72 h-72 bg-coral rounded-full blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold rounded-full blur-[150px] animate-float" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-sm text-white/90 mb-6"
            >
              Professional-Grade Barber & Salon Tools
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-tight text-shadow-lg"
            >
              Tools That <span className="gradient-text">Cut Above</span> The Rest
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/80 mt-6 max-w-xl leading-relaxed"
            >
              From clipper guards to travel cases, BarberVault delivers premium-quality tools trusted by barbers and stylists worldwide.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Link
                href="/shop"
                className="group bg-coral text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-coral-dark transition-all duration-300 flex items-center gap-2"
              >
                Shop Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white py-8 border-b border-mist-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Shipping", desc: `On orders over $${siteConfig.freeShippingThreshold}` },
              { icon: RotateCcw, title: "7-Day Returns", desc: "Hassle-free returns" },
              { icon: ShieldCheck, title: "Warranty", desc: "Up to 1-year coverage" },
              { icon: Lock, title: "Secure Payment", desc: "256-bit SSL encryption" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-mist flex items-center justify-center text-coral shrink-0">
                  <item.icon size={22} />
                </div>
                <div>
                  <p className="font-semibold text-ink text-sm">{item.title}</p>
                  <p className="text-xs text-ink-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Tiles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-display font-bold text-ink mb-3">Shop by Category</h2>
            <p className="text-ink-light max-w-2xl mx-auto">Find exactly what you need from our curated collections of professional barber and salon tools.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {productCategories.map((cat, i) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  href={`/shop/${cat.slug}`}
                  className="group block bg-white rounded-2xl p-6 card-shadow card-shadow-hover transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-ink flex items-center justify-center text-gold mb-4 group-hover:bg-coral group-hover:text-white transition-colors">
                    <cat.icon size={26} />
                  </div>
                  <h3 className="font-display font-semibold text-ink mb-1 group-hover:text-coral transition-colors">{cat.shortName}</h3>
                  <p className="text-xs text-ink-light line-clamp-2">{cat.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <h2 className="text-4xl font-display font-bold text-ink mb-2">Featured Products</h2>
              <p className="text-ink-light">Hand-picked favorites from our collection</p>
            </div>
            <Link href="/shop" className="text-coral font-semibold hover:text-coral-dark transition-colors flex items-center gap-1 text-sm">
              View All <ArrowRight size={16} />
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Guide */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-display font-bold text-ink mb-3">Expert Guides</h2>
            <p className="text-ink-light max-w-2xl mx-auto">Learn from the pros and elevate your craft.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "How to Choose the Right Clipper Guards", excerpt: "A comprehensive guide to selecting the perfect guard size for every cut style.", tag: "Guides", image: "/images/campaign/guides-workstation.png" },
              { title: "Sanitation Best Practices for Barbers", excerpt: "Keep your tools and workstation clean with these professional sanitation tips.", tag: "Hygiene", image: "/images/campaign/hero-barbershop.png" },
              { title: "Building Your Travel Barber Kit", excerpt: "Essential tools every mobile barber needs in their travel case.", tag: "Tips", image: "/images/campaign/brand-story.png" },
            ].map((article, i) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden card-shadow card-shadow-hover transition-all"
              >
                <div className="relative h-48 overflow-hidden bg-ink">
                  <Image src={article.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-4 left-5 text-gold font-display text-4xl font-bold opacity-90">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-coral uppercase tracking-wider">{article.tag}</span>
                  <h3 className="font-display font-bold text-ink mt-2 mb-2">{article.title}</h3>
                  <p className="text-sm text-ink-light">{article.excerpt}</p>
                  <button className="mt-4 text-sm font-semibold text-coral hover:text-coral-dark transition-colors flex items-center gap-1">
                    Read More <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-ink text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-display font-bold mb-4">Built by Barbers, for Barbers</h2>
              <p className="text-white/70 leading-relaxed mb-6">
                BarberVault was founded with a simple mission: to provide professional-grade tools that meet the demands of modern barbers and stylists. Every product in our catalog is tested in real barbershops to ensure it meets our standards for durability, functionality, and value.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                From clipper guards to travel cases, we&apos;ve curated a collection that covers every aspect of your workflow — so you can focus on what you do best: delivering great cuts.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-gold text-ink px-6 py-3 rounded-xl font-semibold hover:bg-gold-dark transition-colors"
              >
                Learn More <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-ink-soft">
                <Image
                  src="/images/campaign/brand-story.png"
                  alt="Classic barber chair in a warmly lit barbershop"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-ink/45 via-transparent to-gold/10" aria-hidden="true" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-display font-bold text-ink mb-3">Get 10% Off Your First Order</h2>
            <p className="text-ink-light mb-8">Subscribe to our newsletter for exclusive deals, new arrivals, and pro tips.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl border border-mist-dark bg-white text-ink focus:outline-none focus:border-coral"
              />
              <button
                type="submit"
                className="bg-coral text-white px-8 py-3 rounded-xl font-semibold hover:bg-coral-dark transition-colors"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
