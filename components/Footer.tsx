"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, FacebookIcon, UpIcon } from "./Icons";

export default function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(scrollY > 700);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="mono small">
          Designed & built by <span className="accent">{profile.name}</span> with Next.js · © {new Date().getFullYear()}
        </p>
        <div className="footer__socials">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={17} /></a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon size={17} /></a>
          <a href={profile.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon size={17} /></a>
        </div>
      </div>
      <button
        className={`to-top ${show ? "to-top--show" : ""}`}
        onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <UpIcon />
      </button>
    </footer>
  );
}
