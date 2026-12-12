export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  private: boolean;
};

export type GitHubFetchResult =
  | { ok: true; username: string; repos: GitHubRepo[] }
  | { ok: false; username: string; error: string };

/**
 * Fetches public repositories from the GitHub REST API with 1-hour caching
 * and rate-limit / error handling. Never exposes private repositories.
 */
export async function fetchPublicRepos(): Promise<GitHubFetchResult> {
  const username = (process.env.GITHUB_USERNAME || "grstudiocreater-del").trim();

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=public&sort=updated&per_page=30`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "GR-Studio-Creator-Website",
        },
        next: { revalidate: 3600 },
      },
    );

    if (response.status === 403 || response.status === 429) {
      return {
        ok: false,
        username,
        error: "GitHub API rate limit reached temporarily. Please check back shortly or view GitHub directly.",
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        username,
        error: `Unable to load public repositories right now (HTTP ${response.status}).`,
      };
    }

    const data = (await response.json()) as GitHubRepo[];
    const publicRepos = (Array.isArray(data) ? data : []).filter((repo) => !repo.private);

    return { ok: true, username, repos: publicRepos };
  } catch {
    return {
      ok: false,
      username,
      error: "Network error while contacting the public GitHub API.",
    };
  }
}
