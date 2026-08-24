export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  options: Record<string, string>;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  variants: ProductVariant[];
  tags: string[];
  featured: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  variant: string;
  variantId: string;
  quantity: number;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
}
