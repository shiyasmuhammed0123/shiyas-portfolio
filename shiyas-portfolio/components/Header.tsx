"use client";

import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 30);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`site-header wrap${scrolled ? " is-scrolled" : ""}`}
    >
      <a className="logo" href="#home" aria-label="Shiyas home">
        shiyas<span>.</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#about" data-nav="about">
          About
        </a>
        <a href="#services" data-nav="services">
          Services
        </a>
        <a href="#work" data-nav="work">
          Work
        </a>
        <a href="#experience" data-nav="experience">
          Experience
        </a>
        <a className="nav-contact" href="#contact" data-nav="contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
