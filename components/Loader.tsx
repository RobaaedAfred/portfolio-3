"use client";

import { useEffect, useState } from "react";

const LINES = [
  "> booting portfolio.exe",
  "> loading modules: react, next, node, mongo",
  "> compiling projects ......... done",
  "> welcome.",
];

export default function Loader() {
  const [step, setStep] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (sessionStorageSafeGet("booted")) {
      setHidden(true);
      return;
    }
    const timers = LINES.map((_, i) => setTimeout(() => setStep(i + 1), 280 * (i + 1)));
    const done = setTimeout(() => finish(), 280 * LINES.length + 450);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, []);

  function finish() {
    setHidden(true);
    try {
      sessionStorage.setItem("booted", "1");
    } catch {}
  }

  return (
    <div className={`loader ${hidden ? "loader--hidden" : ""}`} onClick={finish} aria-hidden={hidden}>
      <div className="loader__box mono">
        {LINES.slice(0, step).map((l) => (
          <div key={l} className="loader__line">{l}</div>
        ))}
        <span className="caret" />
        <div className="loader__bar"><span style={{ width: `${(step / LINES.length) * 100}%` }} /></div>
        <div className="loader__skip">click to skip</div>
      </div>
    </div>
  );
}

function sessionStorageSafeGet(k: string) {
  try {
    return sessionStorage.getItem(k);
  } catch {
    return null;
  }
}
