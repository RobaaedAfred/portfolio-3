"use client";

import { useEffect, useState } from "react";
import { profile, fallbackRepos } from "@/data/portfolio";
import Reveal from "./Reveal";
import { GitHubIcon, StarIcon, ArrowIcon } from "./Icons";

type Repo = { name: string; description: string | null; language: string | null; stargazers_count: number; html_url: string; fork?: boolean };

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6", JavaScript: "#f1e05a", Python: "#3572A5", HTML: "#e34c26", CSS: "#563d7c", "Jupyter Notebook": "#DA5B0B", "C++": "#f34b7d",
};

/** Pulls your latest public repos live from the GitHub API. */
export default function GitHubRepos() {
  const [repos, setRepos] = useState<Repo[]>(fallbackRepos);
  const [live, setLive] = useState(false);

  useEffect(() => {
    fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=30`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: Repo[]) => {
        const own = data.filter((r) => !r.fork && r.name !== profile.githubUsername).slice(0, 6);
        if (own.length) { setRepos(own); setLive(true); }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="container repos">
      <Reveal className="repos__head">
        <h3><GitHubIcon size={20} /> More on GitHub</h3>
        <span className="mono muted">{live ? "● live from GitHub API" : "pinned repositories"}</span>
      </Reveal>
      <div className="repos-grid">
        {repos.map((r, i) => (
          <Reveal key={r.name} delay={i * 60}>
            <a className="repo glass" href={r.html_url} target="_blank" rel="noreferrer">
              <div className="repo__name mono">{r.name}</div>
              <p>{r.description || "No description yet."}</p>
              <div className="repo__meta mono">
                {r.language && (
                  <span><i style={{ background: LANG_COLORS[r.language] || "#8b949e" }} /> {r.language}</span>
                )}
                <span><StarIcon size={13} /> {r.stargazers_count}</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="center">
        <a className="btn btn--ghost" href={profile.socials.github} target="_blank" rel="noreferrer">
          View all repositories <ArrowIcon size={15} />
        </a>
      </Reveal>
    </div>
  );
}
