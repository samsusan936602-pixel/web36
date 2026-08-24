"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShoppingBag, Check, ChevronLeft, Minus, Plus } from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
import { useToast } from "@/components/ui/ToastProvider";
import ProductCard from "@/components/product/ProductCard";
import { productCategories } from "@/config/site";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants.find((v) => v.available) || product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToast();
  const discount = calculateDiscount(product.price, product.compareAtPrice);
  const related = getRelatedProducts(slug, product.category, 4);
  const category = productCategories.find((c) => c.slug === product.category);

  const handleAddToCart = () => {
    if (!selectedVariant?.available) return;
    addItem({
      id: `${product.id}-${selectedVariant.id}`,
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: selectedVariant.price,
      image: product.images[0],
      variant: selectedVariant.title,
      variantId: selectedVariant.id,
      quantity,
    });
    showToast(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href={`/shop/${product.category}`} className="inline-flex items-center gap-1 text-sm text-ink-light hover:text-coral transition-colors mb-6">
          <ChevronLeft size={16} /> Back to {category?.shortName || "Shop"}
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-mist card-shadow mb-4">
              <Image
                src={product.images[selectedImage]}
                alt={product.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-coral text-white text-sm font-bold px-3 py-1.5 rounded-full">
                  -{discount}%
                </span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${i === selectedImage ? "border-coral" : "border-transparent"}`}
                  >
                    <Image src={img} alt={`${product.title} ${i + 1}`} fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <span className="text-sm font-semibold text-coral uppercase tracking-wider">{category?.name}</span>
            <h1 className="text-3xl font-display font-bold text-ink mt-2 mb-3">{product.title}</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-ink">{formatPrice(selectedVariant?.price || product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-lg text-ink-light line-through">{formatPrice(product.compareAtPrice)}</span>
              )}
              {discount > 0 && (
                <span className="bg-coral/10 text-coral text-sm font-bold px-2 py-1 rounded">Save {discount}%</span>
              )}
            </div>

            <p className="text-ink-light leading-relaxed mb-6">{product.description}</p>

            {/* Variant Selection */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-ink mb-2">Select Option:</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    disabled={!variant.available}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-all ${
                      selectedVariant?.id === variant.id
                        ? "border-coral bg-coral text-white"
                        : variant.available
                        ? "border-mist-dark bg-white text-ink hover:border-coral"
                        : "border-mist-dark bg-mist text-ink-light cursor-not-allowed"
                    }`}
                  >
                    {variant.title}
                    {!variant.available && " (Out of Stock)"}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-ink mb-2">Quantity:</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-lg bg-mist flex items-center justify-center hover:bg-mist-dark transition-colors">
                  <Minus size={16} />
                </button>
                <span className="text-lg font-bold w-10 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-lg bg-mist flex items-center justify-center hover:bg-mist-dark transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedVariant?.available}
              className="w-full bg-coral text-white py-4 rounded-xl font-semibold text-lg hover:bg-coral-dark transition-colors disabled:bg-mist-dark disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {selectedVariant?.available ? (
                <>
                  <ShoppingBag size={20} /> Add to Cart — {formatPrice((selectedVariant?.price || product.price) * quantity)}
                </>
              ) : (
                "Out of Stock"
              )}
            </button>

            {/* Trust Badges */}
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-ink-light"><Check size={16} className="text-green-600" /> Free shipping over $50</div>
              <div className="flex items-center gap-2 text-ink-light"><Check size={16} className="text-green-600" /> 7-day returns</div>
              <div className="flex items-center gap-2 text-ink-light"><Check size={16} className="text-green-600" /> Secure checkout</div>
              <div className="flex items-center gap-2 text-ink-light"><Check size={16} className="text-green-600" /> Warranty included</div>
            </div>

            {product.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-mist text-ink-light px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-display font-bold text-ink mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
