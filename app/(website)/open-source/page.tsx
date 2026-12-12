import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { OpenSourceShowcase } from "@/components/opensource/OpenSourceShowcase";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { fetchPublicRepos } from "@/lib/github";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Open Source",
  description:
    "Public GitHub repositories, languages, and live project links from GR Studio Creator.",
  path: "/open-source",
});

export default async function OpenSourcePage() {
  const result = await fetchPublicRepos();

  return (
    <>
      <PageHeader
        eyebrow="GR // Public GitHub Repositories"
        title="Open Source &amp; Public Code."
        description="Live public repositories fetched directly from the GitHub REST API with cached responses and zero fabricated statistics."
        aside={
          <a
            href={`https://github.com/${encodeURIComponent(result.username)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 px-4 py-3 font-mono text-xs text-[#E8EAF0] transition-colors hover:border-[#65D9E8]/50 hover:text-[#65D9E8]"
          >
            <span>github.com/{result.username}</span>
            <Icon name="arrow-up-right" size={14} />
          </a>
        }
      />

      <section aria-label="Public GitHub repositories" className="bg-[#080A0F] py-16 sm:py-24">
        <Container>
          <OpenSourceShowcase
            username={result.username}
            repos={result.ok ? result.repos : []}
            error={result.ok ? undefined : result.error}
          />
        </Container>
      </section>
    </>
  );
}
