import { siteConfig, productCategories } from "@/config/site";
import { products } from "@/lib/data/products";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/cart`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/checkout`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/auth/login`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/auth/register`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const policyPages: MetadataRoute.Sitemap = [
    "shipping", "returns", "refund", "privacy", "terms",
    "warranty", "cookies", "prop65", "accessibility",
  ].map((p) => ({
    url: `${baseUrl}/policies/${p}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  const categoryPages: MetadataRoute.Sitemap = productCategories.map((cat) => ({
    url: `${baseUrl}/shop/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...policyPages, ...categoryPages, ...productPages];
}
