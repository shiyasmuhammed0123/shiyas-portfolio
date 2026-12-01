"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [farDown, setFarDown] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // On the home page, the logo doubles as a "back to top" button.
  function onLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/" || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname);
    }
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 30);
      setFarDown(window.scrollY > 500);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`site-header wrap${scrolled ? " is-scrolled" : ""}${
        farDown && pathname === "/" ? " is-far" : ""
      }`}
    >
      <Link
        className="logo"
        href="/"
        aria-label={
          farDown && pathname === "/" ? "Back to top" : "Shiyas home"
        }
        title={farDown && pathname === "/" ? "Back to top" : undefined}
        onClick={onLogoClick}
      >
        shiyas<span>.</span>
        <i className="logo-top" aria-hidden="true">
          ↑
        </i>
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
        <Link href="/blog" data-nav="blog">
          Blog
        </Link>
        <a className="nav-contact" href="#contact" data-nav="contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
