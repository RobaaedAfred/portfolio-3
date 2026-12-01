"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile, skills, projects, journey } from "@/data/portfolio";
import { toggleTheme, scrollToId } from "@/lib/theme";
import { SectionHeading } from "./Reveal";
import Reveal from "./Reveal";

type Line = { kind: "in" | "out"; node: ReactNode };

const COMMANDS = ["help", "whoami", "about", "skills", "projects", "education", "contact", "socials", "theme", "goto", "date", "sudo", "clear"];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", node: <>Welcome to <span className="accent">robaaed.sh</span> v1.0. Type <b className="accent">help</b> to see what I can do.</> },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  function run(raw: string): ReactNode | "clear" {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    switch ((cmd || "").toLowerCase()) {
      case "":
        return null;
      case "help":
        return (
          <div className="term-grid">
            {[
              ["whoami", "who am I?"],
              ["about", "short bio"],
              ["skills", "my tech stack"],
              ["projects", "featured projects"],
              ["education", "degree & milestones"],
              ["contact", "how to reach me"],
              ["socials", "find me online"],
              ["theme", "toggle light / dark"],
              ["goto <section>", "scroll to a section"],
              ["date", "my local time"],
              ["clear", "clear the screen"],
            ].map(([c, d]) => (
              <span key={c}><b className="accent">{c}</b><i>{d}</i></span>
            ))}
          </div>
        );
      case "whoami":
        return `${profile.name} — ${profile.roles[0]} based in ${profile.location}.`;
      case "about":
        return profile.summary;
      case "skills":
        return (
          <div>
            {skills.map((g) => (
              <div key={g.title}><b className="accent">{g.title.padEnd(16, " ")}</b> {g.items.join(", ")}</div>
            ))}
          </div>
        );
      case "projects":
        return (
          <div>
            {projects.map((p) => (
              <div key={p.title}>
                <b className="accent">{p.emoji} {p.title}</b> — {p.subtitle}
                <div className="muted">  {p.tech.join(" · ")}</div>
              </div>
            ))}
            <div className="muted">Tip: run <b>goto projects</b> to see the cards.</div>
          </div>
        );
      case "education":
        return (
          <div>
            {journey.map((j) => (
              <div key={j.title}><b className="accent">[{j.period}]</b> {j.title} <span className="muted">· {j.org}</span></div>
            ))}
          </div>
        );
      case "contact":
        return (
          <div>
            <div>email  → <a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <div>phone  → {profile.phone}</div>
            <div>where  → {profile.location}</div>
          </div>
        );
      case "socials":
        return (
          <div>
            {Object.entries(profile.socials).map(([k, v]) => (
              <div key={k}>{k.padEnd(9, " ")}→ <a href={v} target="_blank" rel="noreferrer">{v.replace("https://", "")}</a></div>
            ))}
          </div>
        );
      case "theme":
        toggleTheme();
        return "Theme toggled ✨";
      case "goto": {
        const id = (args[0] || "").toLowerCase();
        const ok = ["home", "about", "skills", "projects", "journey", "contact"].includes(id);
        if (ok) setTimeout(() => scrollToId(id), 200);
        return ok ? `Navigating to #${id}…` : "Usage: goto <home|about|skills|projects|journey|contact>";
      }
      case "date":
        return new Date().toLocaleString("en-US", { timeZone: profile.timezone, dateStyle: "full", timeStyle: "short" }) + " (Dhaka)";
      case "sudo":
        return args.join(" ").toLowerCase().includes("hire")
          ? <>Permission granted ✅ Excellent choice. Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a></>
          : "Nice try. Try: sudo hire-me";
      case "ls":
        return "about.md  skills.json  projects/  education.txt  contact.vcf";
      case "clear":
        return "clear";
      default:
        return <>command not found: {cmd}. Type <b className="accent">help</b>.</>;
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const out = run(value);
    if (out === "clear") {
      setLines([]);
    } else {
      setLines((l) => [...l, { kind: "in", node: value }, ...(out ? [{ kind: "out" as const, node: out }] : [])]);
    }
    if (value.trim()) setHistory((h) => [value, ...h]);
    setHIdx(-1);
    setValue("");
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      if (history[i] !== undefined) { setHIdx(i); setValue(history[i]); }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(Math.max(i, -1));
      setValue(i >= 0 ? history[i] : "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMANDS.find((c) => c.startsWith(value.toLowerCase()));
      if (match && value) setValue(match);
    }
  }

  const quick = ["help", "whoami", "skills", "projects", "sudo hire-me"];

  return (
    <section id="terminal" className="section container">
      <SectionHeading index="05" kicker="interactive" title="Prefer the command line?" />
      <Reveal>
        <div className="terminal" onClick={() => inputRef.current?.focus()}>
          <div className="terminal__bar">
            <span /><span /><span />
            <em className="mono">guest@robaaed: ~</em>
          </div>
          <div className="terminal__body mono" ref={bodyRef}>
            {lines.map((l, i) => (
              <div key={i} className={`term-line term-line--${l.kind}`}>
                {l.kind === "in" && <span className="prompt">guest@robaaed:~$</span>} {l.node}
              </div>
            ))}
            <form onSubmit={submit} className="term-line term-input">
              <span className="prompt">guest@robaaed:~$</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKey}
                aria-label="Terminal input"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </div>
        </div>
        <div className="term-quick">
          {quick.map((q) => (
            <button key={q} className="chip chip--btn mono" onClick={() => { setValue(q); inputRef.current?.focus(); }}>
              {q}
            </button>
          ))}
          <span className="muted mono small">↑↓ history · Tab autocomplete</span>
        </div>
      </Reveal>
    </section>
  );
}
