"use client";

import { useState } from "react";
import { skills } from "@/data/portfolio";
import Reveal, { SectionHeading } from "./Reveal";

export default function Skills() {
  const [filter, setFilter] = useState<string>("All");
  const groups = filter === "All" ? skills : skills.filter((g) => g.title === filter);
  const all = skills.flatMap((g) => g.items);

  return (
    <section id="skills" className="section container">
      <SectionHeading index="02" kicker="tech stack" title="Tools I build with" />

      <Reveal className="tabs" >
        {["All", ...skills.map((g) => g.title)].map((t) => (
          <button key={t} className={`tab ${filter === t ? "is-active" : ""}`} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </Reveal>

      <div className="skills-grid">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 70} className="skill-card glass spotlight">
            <div className="skill-card__head">
              <span className="skill-card__icon">{g.icon}</span>
              <h3>{g.title}</h3>
              <span className="mono muted">{g.items.length}</span>
            </div>
            <ul className="chips">
              {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="marquee" aria-hidden>
        <div className="marquee__track mono">
          {[...all, ...all].map((s, i) => <span key={i}>{s} <i>✦</i></span>)}
        </div>
      </div>
    </section>
  );
}
