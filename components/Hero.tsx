"use client";

import { useEffect, useRef, useState } from "react";
import { profile, stats } from "@/data/portfolio";
import { scrollToId } from "@/lib/theme";
import { GitHubIcon, LinkedInIcon, FacebookIcon, MailIcon, ArrowIcon } from "./Icons";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, i = 0, del = false, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let delay = del ? 35 : 75;
      if (!del && i === word.length) { del = true; delay = 1600; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const cardRef = useRef<HTMLDivElement>(null);

  // Subtle 3D parallax on the code card
  const onMove = (e: React.PointerEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  const reset = () => { if (cardRef.current) cardRef.current.style.transform = ""; };

  return (
    <section id="home" className="hero container">
      <div className="hero__copy">
        {profile.openToWork && (
          <div className="pill mono fade-up" style={{ animationDelay: "0.1s" }}>
            <span className="pulse" /> Available for work · {profile.location}
          </div>
        )}
        <p className="hero__hi mono fade-up" style={{ animationDelay: "0.2s" }}>Hi there, I&apos;m</p>
        <h1 className="hero__name fade-up" style={{ animationDelay: "0.3s" }}>
          <span className="gradient-text">{profile.name}</span>
        </h1>
        <h2 className="hero__role mono fade-up" style={{ animationDelay: "0.4s" }}>
          <span className="accent">&gt;</span> {role}
          <span className="caret" />
        </h2>
        <p className="hero__tagline fade-up" style={{ animationDelay: "0.5s" }}>{profile.tagline}</p>

        <div className="hero__cta fade-up" style={{ animationDelay: "0.6s" }}>
          <button className="btn btn--primary" onClick={() => scrollToId("projects")}>
            View my work <ArrowIcon size={16} />
          </button>
          <button className="btn btn--ghost" onClick={() => scrollToId("contact")}>Let&apos;s talk</button>
          {profile.resumeUrl && (
            <a className="btn btn--ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume</a>
          )}
        </div>

        <div className="hero__socials fade-up" style={{ animationDelay: "0.7s" }}>
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={profile.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
        </div>
      </div>

      <div className="hero__visual fade-up" style={{ animationDelay: "0.5s" }} onPointerMove={onMove} onPointerLeave={reset}>
        <div className="orbit" aria-hidden>
          <span className="orbit__ring orbit__ring--1"><i>React</i></span>
          <span className="orbit__ring orbit__ring--2"><i>Node</i></span>
          <span className="orbit__ring orbit__ring--3"><i>Mongo</i></span>
        </div>
        <div ref={cardRef} className="code-card">
          <div className="code-card__bar">
            <span /><span /><span />
            <em className="mono">developer.ts</em>
          </div>
          <pre className="mono">
<span className="t-k">const</span> <span className="t-v">developer</span> = {"{"}
{"\n"}  name: <span className="t-s">&quot;{profile.shortName}&quot;</span>,
{"\n"}  stack: [<span className="t-s">&quot;MongoDB&quot;</span>, <span className="t-s">&quot;Express&quot;</span>,
{"\n"}          <span className="t-s">&quot;React&quot;</span>, <span className="t-s">&quot;Node&quot;</span>, <span className="t-s">&quot;Next.js&quot;</span>],
{"\n"}  loves: [<span className="t-s">&quot;clean APIs&quot;</span>, <span className="t-s">&quot;secure auth&quot;</span>],
{"\n"}  cgpa: <span className="t-n">3.87</span>,
{"\n"}  hireable: <span className="t-k">true</span>,
{"\n"}  <span className="t-f">ship</span>: () =&gt; <span className="t-s">&quot;🚀&quot;</span>,
{"\n"}{"}"};
          </pre>
        </div>
      </div>

      <div className="hero__stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <div className="stat__value gradient-text"><Counter {...s} /></div>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
