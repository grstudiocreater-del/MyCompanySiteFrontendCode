import type { MetadataRoute } from "next";
import { clientProjects } from "@/data/clientProjects";
import { insightArticles } from "@/data/insights";
import { legalNav, mainNav } from "@/data/navigation";
import { products } from "@/data/products";
import { technologies } from "@/data/technologies";
import { brand } from "@/lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || brand.website).trim();
  const baseUrl = rawUrl.replace(/\/$/, "");
  const safeBaseUrl = baseUrl.includes("example.com") ? brand.website : baseUrl;

  const lastModified = new Date();
  const staticPaths = [
    "/",
    "/updates",
    "/project-estimator",
    "/project-assistant",
    "/ai-ui-generator",
    "/lab",
    "/open-source",
    "/architecture",
    "/api-playground",
    "/onboarding",
    "/careers",
    "/referral",
    "/trust",
    "/feedback",
    "/insights",
    "/status",
    ...mainNav.map((item) => item.href),
    ...legalNav.map((item) => item.href),
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${safeBaseUrl}${path === "/" ? "" : path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : legalNav.some((item) => item.href === path) ? 0.3 : 0.8,
    })),
    ...products.map((product) => ({
      url: `${safeBaseUrl}/products/${product.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...clientProjects.map((project) => ({
      url: `${safeBaseUrl}/portfolio/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...insightArticles.map((article) => ({
      url: `${safeBaseUrl}/insights/${article.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...technologies.map((tech) => ({
      url: `${safeBaseUrl}/technologies/${tech.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
