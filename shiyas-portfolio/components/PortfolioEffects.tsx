"use client";

import { useEffect } from "react";

export default function PortfolioEffects() {
  useEffect(() => {
    // ── Reduced-motion & pointer queries ──
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const motionButton = document.querySelector(
      ".motion-toggle"
    ) as HTMLButtonElement | null;

    let manualPause = false;
    try {
      manualPause =
        localStorage.getItem("shiyas-motion-paused") === "true";
    } catch {
      /* ignore */
    }
    let paused = manualPause || reduced.matches;

    // ── Canvas ambient particles ──
    let animationFrame = 0;
    let lastFrame = 0;
    let heroVisible = true;
    let width = 0;
    let height = 0;
    let dots: {
      x: number;
      y: number;
      vx: number;
      vy: number;
    }[] = [];
    const canvas = document.getElementById(
      "ambient"
    ) as HTMLCanvasElement | null;
    const ctx = canvas?.getContext("2d") ?? null;
    const hero = canvas?.parentElement ?? null;
    const heroVisual = document.querySelector(
      ".hero-visual"
    ) as HTMLElement | null;
    const hoverCards = document.querySelectorAll<HTMLElement>(
      ".project-cover,.service-list details"
    );

    function draw(move: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      dots.forEach((point, index) => {
        if (move) {
          point.x += point.vx;
          point.y += point.vy;
          if (point.x < 0 || point.x > width) point.vx *= -1;
          if (point.y < 0 || point.y > height) point.vy *= -1;
        }
        ctx.fillStyle = "rgba(240,70,112,.36)";
        ctx.beginPath();
        ctx.arc(point.x, point.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
        for (let j = index + 1; j < dots.length; j++) {
          const other = dots[j];
          const distance = Math.hypot(
            point.x - other.x,
            point.y - other.y
          );
          if (distance < 145) {
            ctx.strokeStyle =
              "rgba(164,99,122," +
              ((1 - distance / 145) * 0.14).toString() +
              ")";
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });
    }

    function resizeCanvas() {
      if (!ctx || !hero) return;
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from(
        { length: width < 700 ? 25 : 45 },
        (_, i) => ({
          x: (i * 137.51) % width,
          y: (i * 89.37) % height,
          vx: (i % 2 ? 1 : -1) * 0.15,
          vy: (i % 3 ? 1 : -1) * 0.1,
        })
      );
      draw(false);
    }

    function frame(time: number) {
      if (paused || document.hidden || !heroVisible || !ctx) {
        animationFrame = 0;
        return;
      }
      if (time - lastFrame > 32) {
        draw(true);
        lastFrame = time;
      }
      animationFrame = requestAnimationFrame(frame);
    }

    function resetPointerEffects() {
      hoverCards.forEach((card) => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.removeProperty("--mx");
        card.style.removeProperty("--my");
      });
      if (heroVisual) {
        heroVisual.style.setProperty("--visual-x", "0px");
        heroVisual.style.setProperty("--visual-y", "0px");
      }
    }

    function syncMotion() {
      paused = manualPause || reduced.matches;
      document.body.classList.toggle("motion-paused", paused);
      document.body.classList.toggle("page-hidden", document.hidden);
      if (motionButton) {
        motionButton.textContent = reduced.matches
          ? "Motion reduced"
          : paused
          ? "Enable motion"
          : "Pause motion";
        motionButton.disabled = reduced.matches;
        motionButton.setAttribute("aria-pressed", String(paused));
      }
      if (paused || document.hidden || !heroVisible) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else if (!animationFrame && ctx) {
        animationFrame = requestAnimationFrame(frame);
      }
      if (paused) {
        resetPointerEffects();
        document.querySelectorAll(".is-waiting").forEach((el) => {
          el.classList.remove("is-waiting");
          el.classList.add("is-visible");
        });
      }
    }

    // ── Motion toggle button ──
    function onMotionToggle() {
      manualPause = !manualPause;
      try {
        localStorage.setItem(
          "shiyas-motion-paused",
          String(manualPause)
        );
      } catch {
        /* ignore */
      }
      syncMotion();
    }
    motionButton?.addEventListener("click", onMotionToggle);
    reduced.addEventListener("change", syncMotion);
    finePointer.addEventListener("change", resetPointerEffects);
    document.addEventListener("visibilitychange", syncMotion);

    // ── Scroll reveal via IntersectionObserver ──
    let revealObserver: IntersectionObserver | null = null;
    let heroObserver: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("is-waiting");
              entry.target.classList.add("is-visible");
              revealObserver!.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06 }
      );
      if (!paused) {
        document
          .querySelectorAll(
            ".section-heading,.about-copy,.service-list details,.project,.experience>div,.contact-heading"
          )
          .forEach((el) => {
            el.classList.add("reveal");
            if (el.getBoundingClientRect().top > innerHeight) {
              el.classList.add("is-waiting");
              revealObserver!.observe(el);
            }
          });
      }
      // Hero visibility observer for canvas perf
      if (hero) {
        heroObserver = new IntersectionObserver((entries) => {
          heroVisible = entries[0].isIntersecting;
          syncMotion();
        });
        heroObserver.observe(hero);
      }
    }

    // ── Scroll-based: reading progress + header + nav highlight ──
    const header = document.querySelector(".site-header") as HTMLElement | null;
    const progress = document.querySelector(
      ".reading-progress"
    ) as HTMLElement | null;
    const navLinks = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav]")
    );
    const navSections = navLinks.map((link) =>
      document.getElementById(link.dataset.nav!)
    );
    let scrollQueued = false;

    function updateScroll() {
      const total =
        document.documentElement.scrollHeight - innerHeight;
      if (progress) {
        progress.style.transform =
          "scaleX(" +
          (total > 0
            ? Math.min(1, Math.max(0, scrollY / total))
            : 0) +
          ")";
      }
      header?.classList.toggle("is-scrolled", scrollY > 30);
      let activeId = "";
      navSections.forEach((section) => {
        if (section && section.getBoundingClientRect().top <= 170)
          activeId = section.id;
      });
      navLinks.forEach((link) => {
        if (link.dataset.nav === activeId)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      scrollQueued = false;
    }

    function onScroll() {
      if (!scrollQueued) {
        scrollQueued = true;
        requestAnimationFrame(updateScroll);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    function onResize() {
      resizeCanvas();
      updateScroll();
    }
    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts) {
      document.fonts.ready.then(() => {
        resizeCanvas();
        updateScroll();
      });
    }

    // ── Pointer tracking on hover cards + hero visual ──
    const cardHandlers: Array<{
      el: HTMLElement;
      move: (e: PointerEvent) => void;
      leave: () => void;
    }> = [];
    hoverCards.forEach((card) => {
      const move = (event: PointerEvent) => {
        if (paused || !finePointer.matches) return;
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        if (card.classList.contains("project-cover")) {
          card.style.setProperty(
            "--rx",
            (0.5 - y / rect.height) * 5 + "deg"
          );
          card.style.setProperty(
            "--ry",
            (x / rect.width - 0.5) * 5 + "deg"
          );
        }
      };
      const leave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cardHandlers.push({ el: card, move, leave });
    });

    const heroVisualMove = (event: PointerEvent) => {
      if (!heroVisual || paused || !finePointer.matches) return;
      const rect = heroVisual.getBoundingClientRect();
      heroVisual.style.setProperty(
        "--visual-x",
        ((event.clientX - rect.left) / rect.width - 0.5) * 10 + "px"
      );
      heroVisual.style.setProperty(
        "--visual-y",
        ((event.clientY - rect.top) / rect.height - 0.5) * 10 + "px"
      );
    };
    const heroVisualLeave = () => {
      if (!heroVisual) return;
      heroVisual.style.setProperty("--visual-x", "0px");
      heroVisual.style.setProperty("--visual-y", "0px");
    };
    heroVisual?.addEventListener("pointermove", heroVisualMove);
    heroVisual?.addEventListener("pointerleave", heroVisualLeave);

    // ── Project button ↔ details sync ──
    const projectButtons =
      document.querySelectorAll<HTMLElement>("[data-project]");
    const projectHandlers: Array<{
      button: HTMLElement;
      handler: () => void;
      details: HTMLElement;
      toggleHandler: () => void;
    }> = [];
    projectButtons.forEach((button) => {
      const details = document.getElementById(
        button.dataset.project!
      );
      if (!details) return;
      const handler = () => {
        const d = details as HTMLDetailsElement;
        d.open = !d.open;
        button.setAttribute("aria-expanded", String(d.open));
        if (d.open) {
          const summary = d.querySelector("summary");
          summary?.focus({ preventScroll: true });
          d.scrollIntoView({
            behavior: paused ? "instant" : "smooth",
            block: "nearest",
          });
        }
        updateScroll();
      };
      const toggleHandler = () => {
        const d = details as HTMLDetailsElement;
        button.setAttribute("aria-expanded", String(d.open));
        updateScroll();
      };
      button.addEventListener("click", handler);
      details.addEventListener("toggle", toggleHandler);
      projectHandlers.push({ button, handler, details, toggleHandler });
    });

    // Service details toggle → update scroll
    const serviceDetails = document.querySelectorAll(
      ".service-list details"
    );
    const serviceToggleHandler = () => updateScroll();
    serviceDetails.forEach((d) =>
      d.addEventListener("toggle", serviceToggleHandler)
    );

    // ── Initial calls ──
    resizeCanvas();
    updateScroll();
    syncMotion();

    // ── Cleanup ──
    return () => {
      cancelAnimationFrame(animationFrame);
      motionButton?.removeEventListener("click", onMotionToggle);
      reduced.removeEventListener("change", syncMotion);
      finePointer.removeEventListener("change", resetPointerEffects);
      document.removeEventListener("visibilitychange", syncMotion);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      revealObserver?.disconnect();
      heroObserver?.disconnect();
      cardHandlers.forEach(({ el, move, leave }) => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
      heroVisual?.removeEventListener("pointermove", heroVisualMove);
      heroVisual?.removeEventListener("pointerleave", heroVisualLeave);
      projectHandlers.forEach(
        ({ button, handler, details, toggleHandler }) => {
          button.removeEventListener("click", handler);
          details.removeEventListener("toggle", toggleHandler);
        }
      );
      serviceDetails.forEach((d) =>
        d.removeEventListener("toggle", serviceToggleHandler)
      );
    };
  }, []);

  return null;
}
