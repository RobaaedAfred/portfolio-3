"use client";

import { about, profile } from "@/data/portfolio";
import Reveal, { SectionHeading } from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section container">
      <SectionHeading index="01" kicker="about me" title="Building products, one commit at a time" />
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 100}><p>{p}</p></Reveal>
          ))}
          <Reveal delay={250}>
            <p className="about__motto mono">
              <span className="accent">while</span>(alive) {"{"} learn(); build(); break(); debug(); improve(); {"}"}
            </p>
          </Reveal>
        </div>
        <Reveal delay={150} className="about__card glass">
          <div className="monogram" aria-hidden>
            <span>{profile.initials}</span>
          </div>
          <dl>
            {about.facts.map((f) => (
              <div key={f.k} className="fact">
                <dt className="mono">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
