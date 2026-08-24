"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";
import { productCategories } from "@/config/site";

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen py-12" />}>
      <ShopContent />
    </Suspense>
  );
}

function ShopContent() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim().toLowerCase() ?? "";

  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesQuery = !query || [product.title, product.description, product.category]
      .some((value) => value.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-ink mb-2">Shop All Products</h1>
          <p className="text-ink-light">
            {query ? `${filtered.length} result${filtered.length === 1 ? "" : "s"} for “${searchParams.get("q")?.trim()}”` : `${products.length} products available`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${activeCategory === "all" ? "bg-ink text-white" : "bg-mist text-ink hover:bg-mist-dark"}`}
          >
            All
          </button>
          {productCategories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${activeCategory === cat.slug ? "bg-ink text-white" : "bg-mist text-ink hover:bg-mist-dark"}`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        <Suspense fallback={<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-square rounded-2xl skeleton" />)}</div>}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="py-12 text-center text-ink-light">No products match that search. Try a different keyword.</p>
          )}
        </Suspense>
      </div>
    </div>
  );
}
