"use client";

import { journey } from "@/data/portfolio";
import Reveal, { SectionHeading } from "./Reveal";

export default function Journey() {
  return (
    <section id="journey" className="section container">
      <SectionHeading index="04" kicker="journey" title="Education & milestones" />
      <ol className="timeline">
        {journey.map((j, i) => (
          <Reveal key={j.title} as="li" delay={i * 90} className="timeline__item">
            <span className="timeline__dot" />
            <div className="timeline__card glass">
              <span className="timeline__period mono">{j.period}</span>
              <h3>{j.title}</h3>
              <p className="timeline__org">{j.org}</p>
              <p>{j.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
