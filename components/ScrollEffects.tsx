"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // ---- reveal on scroll ----
    const revealables = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    // Anything already on screen is shown straight away, so nothing
    // flashes in. Only then do we let the CSS hide what's below the fold.
    revealables.forEach((el) => {
      const box = el.getBoundingClientRect();
      const onScreen = box.top < window.innerHeight && box.bottom > 0;
      if (onScreen) el.classList.add("is-visible");
    });

    document.documentElement.classList.add("js-reveal");

    let observer: IntersectionObserver | undefined;

    if (reduceMotion) {
      revealables.forEach((el) => el.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
      );
      revealables.forEach((el) => observer?.observe(el));
    }

    // ---- scroll-linked bits ----
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]")
    );
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-nav]")
    );
    const banner = document.querySelector<HTMLElement>(".banner");
    const toTop = document.querySelector<HTMLElement>(".toTop");
    const root = document.documentElement;

    let frame = 0;

    const update = () => {
      frame = 0;

      const scrolled = window.scrollY;
      const travel = root.scrollHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(scrolled / travel, 1) : 0;
      root.style.setProperty("--progress", String(progress));

      // banner content drifts up and fades as you scroll past it
      if (banner && !reduceMotion) {
        const height = banner.offsetHeight || 1;
        const out = Math.min(scrolled / height, 1);
        banner.style.setProperty("--out", out.toFixed(3));
      }

      // back to top appears once you are properly into the page
      toTop?.classList.toggle("is-shown", scrolled > window.innerHeight * 0.8);

      let active = sections[0]?.id ?? "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 140) active = section.id;
      }

      links.forEach((link) => {
        if (link.getAttribute("href") === `#${active}`)
          link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      root.classList.remove("js-reveal");
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <button
        type="button"
        className="toTop"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          })
        }
      >
        <span aria-hidden="true">↑</span>
      </button>
    </>
  );
}