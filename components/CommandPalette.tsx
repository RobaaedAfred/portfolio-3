"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { toggleTheme, scrollToId } from "@/lib/theme";
import { SearchIcon } from "./Icons";

type Cmd = { label: string; hint: string; run: () => void };

/** Ctrl/⌘ + K quick navigation. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const cmds: Cmd[] = useMemo(() => [
    ...["home", "about", "skills", "projects", "journey", "terminal", "contact"].map((id) => ({
      label: `Go to ${id[0].toUpperCase() + id.slice(1)}`, hint: "section", run: () => scrollToId(id),
    })),
    { label: "Toggle light / dark theme", hint: "action", run: toggleTheme },
    { label: "Copy email address", hint: "action", run: () => navigator.clipboard?.writeText(profile.email) },
    { label: "Send me an email", hint: "link", run: () => (window.location.href = `mailto:${profile.email}`) },
    { label: "Open GitHub", hint: "link", run: () => window.open(profile.socials.github, "_blank") },
    { label: "Open LinkedIn", hint: "link", run: () => window.open(profile.socials.linkedin, "_blank") },
  ], []);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) { setQ(""); setIdx(0); setTimeout(() => inputRef.current?.focus(), 30); }
  }, [open]);

  if (!open) return null;

  const exec = (c?: Cmd) => { if (!c) return; setOpen(false); setTimeout(c.run, 60); };

  return (
    <div className="palette" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="palette__panel glass" onClick={(e) => e.stopPropagation()}>
        <div className="palette__search">
          <SearchIcon />
          <input
            ref={inputRef}
            value={q}
            placeholder="Type a command or search…"
            onChange={(e) => { setQ(e.target.value); setIdx(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
              if (e.key === "Enter") exec(list[idx]);
            }}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette__list">
          {list.map((c, i) => (
            <li key={c.label}>
              <button className={i === idx ? "is-active" : ""} onMouseEnter={() => setIdx(i)} onClick={() => exec(c)}>
                {c.label} <span className="mono">{c.hint}</span>
              </button>
            </li>
          ))}
          {!list.length && <li className="palette__empty mono">No results</li>}
        </ul>
      </div>
    </div>
  );
}
