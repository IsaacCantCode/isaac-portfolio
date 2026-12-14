"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = ["home", "projects", "stack", "about", "contact"];

/**
 * Global scroll-driven behaviour:
 * - scroll-reveal ([data-reveal] → .is-visible)
 * - active section tracking (nav indicator)
 * - scroll progress bar, hero fade/parallax, scroll cue fade
 * - gentle parallax on [data-parallax] elements
 * Everything is skipped for users who prefer reduced motion.
 */
export function useSiteInteractions() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    /* Scroll reveal */
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let revealObserver: IntersectionObserver | null = null;
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver?.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => revealObserver?.observe(el));
    }

    /* Active section */
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));

    /* Scroll-driven effects */
    const progress = document.querySelector<HTMLElement>(".scroll-progress");
    const heroContent = document.querySelector<HTMLElement>(".hero-content");
    const heroCue = document.querySelector<HTMLElement>(".hero-bottom");
    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      setScrolled(y > 12);

      if (reduce) return;

      if (heroContent && y < window.innerHeight) {
        const t = Math.min(y / (window.innerHeight * 0.7), 1);
        heroContent.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
        heroContent.style.opacity = String(1 - t);
      }
      if (heroCue) heroCue.style.opacity = String(Math.max(0, 1 - y / 160));

      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
        const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.translate = `0 ${(-offset * 0.05).toFixed(1)}px`;
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      revealObserver?.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { activeSection, scrolled };
}
