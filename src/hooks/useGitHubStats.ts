import { useEffect, useState } from 'react';

export interface GitHubStats {
  publicRepos: number;
  followers: number;
}

const GITHUB_USER = 'AnderssonProgramming';
const CACHE_KEY = 'gh-stats';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

// Snapshot from Oct 2026, shown until (or if) the live request succeeds
const FALLBACK: GitHubStats = { publicRepos: 84, followers: 294 };

const readCache = (): GitHubStats | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, stats } = JSON.parse(raw);
    return Date.now() - at < CACHE_TTL_MS ? stats : null;
  } catch {
    return null;
  }
};

export const useGitHubStats = (): GitHubStats => {
  const [stats, setStats] = useState<GitHubStats>(() => readCache() ?? FALLBACK);

  useEffect(() => {
    if (readCache()) return;
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${GITHUB_USER}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        const fresh = { publicRepos: data.public_repos, followers: data.followers };
        if (typeof fresh.publicRepos !== 'number' || typeof fresh.followers !== 'number') return;
        setStats(fresh);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), stats: fresh }));
        } catch {
          // Storage unavailable (private mode); live values still render
        }
      })
      .catch(() => {
        // Rate-limited or offline: keep the fallback snapshot
      });
    return () => controller.abort();
  }, []);

  return stats;
};
