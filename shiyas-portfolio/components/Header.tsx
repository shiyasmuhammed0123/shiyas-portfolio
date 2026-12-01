"use client";

import Link from "next/link";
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
      <Link className="logo" href="/" aria-label="Shiyas home">
        shiyas<span>.</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#about" data-nav="about">
          About
        </Link>
        <Link href="/#services" data-nav="services">
          Services
        </Link>
        <Link href="/#work" data-nav="work">
          Work
        </Link>
        <Link href="/#experience" data-nav="experience">
          Experience
        </Link>
        <a className="nav-contact" href="#contact" data-nav="contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
