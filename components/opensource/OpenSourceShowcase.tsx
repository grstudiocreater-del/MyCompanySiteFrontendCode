"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { GitHubRepo } from "@/lib/github";
import { cn } from "@/lib/utils";

type OpenSourceShowcaseProps = {
  username: string;
  repos: GitHubRepo[];
  error?: string;
};

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function OpenSourceShowcase({ username, repos, error }: OpenSourceShowcaseProps) {
  const [selectedLang, setSelectedLang] = useState<string>("All");
  const [search, setSearch] = useState("");

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ["All", ...Array.from(set)];
  }, [repos]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return repos.filter((repo) => {
      const langMatch = selectedLang === "All" || repo.language === selectedLang;
      const searchMatch =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description ?? "").toLowerCase().includes(q);
      return langMatch && searchMatch;
    });
  }, [repos, search, selectedLang]);

  if (error) {
    return (
      <div className="rounded-[24px] border border-amber-400/30 bg-amber-400/10 p-6 text-sm text-amber-200">
        <p className="font-semibold">GitHub API Notice</p>
        <p className="mt-1">{error}</p>
        <a
          href={`https://github.com/${encodeURIComponent(username)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-white underline underline-offset-4"
        >
          <span>View @{username} on GitHub</span>
          <Icon name="arrow-up-right" size={14} />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#E8EAF0]/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter repositories by language" className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <button
              key={lang}
              type="button"
              aria-pressed={selectedLang === lang}
              onClick={() => setSelectedLang(lang)}
              className={cn(
                "min-h-9 rounded-full border px-3.5 py-1 font-mono text-xs transition-colors",
                selectedLang === lang
                  ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                  : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:text-white",
              )}
            >
              {lang}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter repositories..."
          aria-label="Filter repositories"
          className="w-full rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/80 px-4 py-2 text-sm text-[#E8EAF0] placeholder:text-[#E8EAF0]/40 focus:border-[#555BFF] focus:outline-none sm:w-64"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/60 p-8 text-center text-sm text-[#E8EAF0]/65">
          No public repositories found for this filter on @{username}.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((repo) => (
            <article
              key={repo.id}
              className="flex h-full flex-col justify-between rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 transition-colors hover:border-[#555BFF]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#65D9E8] uppercase">
                    {repo.language || "Repository"}
                  </span>
                  <span className="font-mono text-[11px] text-[#E8EAF0]/50">
                    Updated {formatDate(repo.updated_at)}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-[#E8EAF0] break-words">{repo.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/70">
                  {repo.description || "Public repository."}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#E8EAF0]/10 pt-4">
                <div className="flex items-center gap-4 font-mono text-xs text-[#E8EAF0]/65">
                  <span>Stars: {repo.stargazers_count}</span>
                  <span>Forks: {repo.forks_count}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#65D9E8] hover:text-white"
                  >
                    <span>Source Code</span>
                    <Icon name="arrow-up-right" size={14} />
                  </a>
                  {repo.homepage && repo.homepage.startsWith("http") && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A477FF] hover:text-white"
                    >
                      <span>Live Demo</span>
                      <Icon name="arrow-up-right" size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
