"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import Reveal, { SectionHeading } from "./Reveal";
import { MailIcon, PhoneIcon, PinIcon, CopyIcon, ArrowIcon } from "./Icons";

function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-US", { timeZone: profile.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="mono">{t || "--:--:--"}</span>;
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  // Opens the visitor's email app with the message pre-filled.
  // To send from the site directly, swap this for an API route / Resend / Formspree.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section container">
      <SectionHeading index="06" kicker="contact" title="Let's build something together" />
      <div className="contact">
        <Reveal className="contact__info">
          <p className="lead">
            I&apos;m currently looking for a junior full stack role and open to freelance work. Whether you have a
            question or an opportunity, my inbox is always open.
          </p>
          <ul className="contact__list">
            <li className="glass">
              <MailIcon /> <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button className="icon-btn" onClick={copy} aria-label="Copy email">
                {copied ? <span className="mono small accent">copied!</span> : <CopyIcon size={16} />}
              </button>
            </li>
            <li className="glass"><PhoneIcon /> <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
            <li className="glass"><PinIcon /> {profile.location} · <LocalTime /></li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className="contact__form glass" onSubmit={submit}>
            <label>
              <span className="mono">name</span>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
            </label>
            <label>
              <span className="mono">email</span>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
            </label>
            <label>
              <span className="mono">message</span>
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or role…" />
            </label>
            <button className="btn btn--primary" type="submit">
              Send message <ArrowIcon size={16} />
            </button>
            {sent && <p className="mono small accent">Opening your email app… thanks for reaching out!</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
