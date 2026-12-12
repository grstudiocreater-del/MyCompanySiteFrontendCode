import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { getInsight, insightArticles } from "@/data/insights";
import { brand } from "@/lib/brand";
import { createMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return insightArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return { title: "Article not found" };

  return createMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();

  const related = insightArticles.filter((item) => item.slug !== article.slug).slice(0, 2);
  const articleUrl = `${brand.website}/insights/${article.slug}`;
  const shareText = encodeURIComponent(article.title);
  const shareUrl = encodeURIComponent(articleUrl);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: brand.website },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${brand.website}/insights` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHeader
        eyebrow={`${article.category} · ${article.readingTime}`}
        title={article.title}
        description={article.excerpt}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/insights"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#E8EAF0]/80 hover:text-white"
          >
            ← All Insights
          </Link>
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-4 py-1.5 font-mono text-xs text-[#65D9E8] hover:bg-[#65D9E8]/20"
          >
            <span>Share on X</span>
            <Icon name="arrow-up-right" size={13} />
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#555BFF]/40 bg-[#555BFF]/15 px-4 py-1.5 font-mono text-xs text-white hover:bg-[#555BFF]/25"
          >
            <span>Share on LinkedIn</span>
            <Icon name="arrow-up-right" size={13} />
          </a>
        </div>
      </PageHeader>

      <article className="bg-[#080A0F] py-16 sm:py-24">
        <Container className="max-w-3xl space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#E8EAF0] sm:text-3xl">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-[#E8EAF0]/80 sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          {related.length > 0 && (
            <div className="border-t border-[#E8EAF0]/10 pt-10">
              <h2 className="font-display text-xl font-bold text-[#E8EAF0]">Related Engineering Notes</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/insights/${item.slug}`}
                    className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-5 transition-colors hover:border-[#555BFF]/50"
                  >
                    <p className="font-mono text-[10px] text-[#65D9E8] uppercase">{item.category}</p>
                    <h3 className="mt-2 font-display text-base font-bold text-[#E8EAF0]">{item.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </article>

      <InnerClosingCta
        eyebrow="GR // Work With Us"
        title="READY TO BUILD?"
        description="Discuss your architecture and engineering goals with our team."
      />
    </>
  );
}
