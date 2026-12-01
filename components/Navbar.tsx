"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { getTheme, toggleTheme, scrollToId, type Theme } from "@/lib/theme";
import { SunIcon, MoonIcon, SearchIcon, MenuIcon, CloseIcon } from "./Icons";

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "terminal", label: "Terminal" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    setThemeState(getTheme());
    const onTheme = () => setThemeState(getTheme());
    window.addEventListener("themechange", onTheme);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      setScrolled(scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...NAV.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("themechange", onTheme);
      io.disconnect();
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="nav__inner container">
        <button className="logo mono" onClick={() => go("home")} aria-label="Back to top">
          <span className="logo__mark">{profile.initials}</span>
          <span className="logo__text">Robaaed<span className="accent">Afred.</span></span>
        </button>

        <nav className={`nav__links ${open ? "nav__links--open" : ""}`} aria-label="Primary">
          {NAV.map((n, i) => (
            <button key={n.id} onClick={() => go(n.id)} className={active === n.id ? "is-active" : ""}>
              <span className="mono accent">0{i + 1}.</span> {n.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            className="kbd-btn"
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            aria-label="Open command palette"
          >
            <SearchIcon size={15} /> <kbd>Ctrl K</kbd>
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button className="icon-btn nav__menu" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
