import { notFound } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { getProductsByCategory } from "@/lib/data/products";
import { getCategoryBySlug, productCategories } from "@/config/site";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return productCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const products = getProductsByCategory(category);
  const Icon = cat.icon;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-ink flex items-center justify-center text-gold">
            <Icon size={26} />
          </div>
          <div>
            <h1 className="text-4xl font-display font-bold text-ink">{cat.name}</h1>
            <p className="text-ink-light mt-1">{cat.description}</p>
          </div>
        </div>

        <p className="text-sm text-ink-light mb-6">{products.length} products</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
