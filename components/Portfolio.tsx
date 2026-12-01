"use client";

import { useEffect } from "react";
import Loader from "./Loader";
import Background from "./Background";
import Cursor from "./Cursor";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import GitHubRepos from "./GitHubRepos";
import Journey from "./Journey";
import Terminal from "./Terminal";
import Contact from "./Contact";
import Footer from "./Footer";
import CommandPalette from "./CommandPalette";

export default function Portfolio() {
  // Mouse-follow spotlight glow on any element with the .spotlight class
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <Loader />
      <Background />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubRepos />
        <Journey />
        <Terminal />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
