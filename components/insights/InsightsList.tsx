"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { insightCategories, type InsightArticle } from "@/data/insights";
import { cn } from "@/lib/utils";

export function InsightsList({ articles }: { articles: InsightArticle[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((article) => {
      const catMatch = selectedCategory === "All" || article.category === selectedCategory;
      const searchMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [articles, search, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#E8EAF0]/10 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {["All", ...insightCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "min-h-9 rounded-full border px-3.5 py-1 font-mono text-xs transition-colors",
                  selectedCategory === cat
                    ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                    : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:text-white",
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search engineering insights"
            className="w-full rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/80 px-4 py-2 text-sm text-[#E8EAF0] placeholder:text-[#E8EAF0]/40 focus:border-[#555BFF] focus:outline-none sm:w-64"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/60 p-8 text-center text-sm text-[#E8EAF0]/65">
          No engineering notes match this filter yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group flex h-full flex-col justify-between rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 transition-colors hover:border-[#555BFF]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-3 py-0.5 font-mono text-[10px] text-[#65D9E8] uppercase">
                    {article.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#E8EAF0]/50">{article.readingTime}</span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#E8EAF0] group-hover:text-white">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/70">{article.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E8EAF0]/10 pt-4 font-mono text-xs text-[#65D9E8]">
                <span>{article.publishedLabel}</span>
                <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
