"use client";

import { useEffect, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import Reveal, { SectionHeading } from "./Reveal";
import { GitHubIcon, ExternalIcon, CloseIcon, ArrowIcon } from "./Icons";

function tilt(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
}
function untilt(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.transform = "";
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const [tech, setTech] = useState("All");
  const allTech = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tech))).slice(0, 9)];
  const list = tech === "All" ? projects : projects.filter((p) => p.tech.includes(tech));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="projects" className="section container">
      <SectionHeading index="03" kicker="featured work" title="Things I've built" />

      <Reveal className="tabs">
        {allTech.map((t) => (
          <button key={t} className={`tab ${tech === t ? "is-active" : ""}`} onClick={() => setTech(t)}>{t}</button>
        ))}
      </Reveal>

      <div className="projects-grid">
        {list.map((p, i) => (
          <Reveal key={p.title} delay={i * 90} as="article" className="project-wrap">
            <div
              className="project glass spotlight"
              style={{ ["--accent" as string]: p.accent }}
              onPointerMove={tilt}
              onPointerLeave={untilt}
              data-hover
            >
              <div className="project__top">
                <span className="project__emoji" aria-hidden>{p.emoji}</span>
                <div className="project__links">
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} source code`}><GitHubIcon /></a>}
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`}><ExternalIcon /></a>}
                </div>
              </div>
              <p className="project__sub mono">{p.subtitle}</p>
              <h3 className="project__title">{p.title}</h3>
              <p className="project__desc">{p.description}</p>
              <ul className="project__tech mono">
                {p.tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <button className="project__more" onClick={() => setOpen(p)}>
                Case study <ArrowIcon size={14} />
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className="modal__panel glass" style={{ ["--accent" as string]: open.accent }} onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn modal__close" onClick={() => setOpen(null)} aria-label="Close"><CloseIcon /></button>
            <span className="project__emoji">{open.emoji}</span>
            <p className="project__sub mono">{open.subtitle}</p>
            <h3 className="modal__title">{open.title}</h3>
            <p>{open.description}</p>
            <h4 className="mono accent">// highlights</h4>
            <ul className="modal__list">
              {open.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <h4 className="mono accent">// stack</h4>
            <ul className="project__tech mono">{open.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="hero__cta">
              {open.live && <a className="btn btn--primary" href={open.live} target="_blank" rel="noreferrer">Live demo <ExternalIcon size={15} /></a>}
              {open.repo && <a className="btn btn--ghost" href={open.repo} target="_blank" rel="noreferrer"><GitHubIcon size={16} /> Source</a>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
