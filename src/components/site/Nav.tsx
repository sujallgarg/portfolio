"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/site";
import { SocialIcons } from "./Socials";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > 400 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav${solid || open ? " solid" : ""}${hidden && !open ? " hide" : ""}`}>
        <div className="nav-in pad">
          <a href="#top" className="brand" data-scroll aria-label="Sujal Garg, back to top">
            <span className="mark">SG</span>
            Sujal Garg
          </a>
          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="roll" data-scroll>
                <span>{l.label}</span>
                <span aria-hidden>{l.label}</span>
              </a>
            ))}
          </nav>
          <a href="#contact" className="nav-cta" data-scroll>
            <i className="dot" aria-hidden />
            <span className="roll">
              <span>Let&apos;s Connect</span>
              <span aria-hidden>Let&apos;s Connect</span>
            </span>
          </a>
          <button
            type="button"
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </header>
      <div id="menu" className={`menu${open ? " open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} data-scroll onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {l.label}
            </a>
          ))}
        </nav>
        <SocialIcons tabIndex={open ? 0 : -1} />
      </div>
    </>
  );
}
