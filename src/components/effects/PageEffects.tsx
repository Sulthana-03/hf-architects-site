"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { scrollControl } from "@/lib/scroll-lock";

gsap.registerPlugin(ScrollTrigger, SplitText);

const FADE_FROM: Record<string, gsap.TweenVars> = {
  "fade-up": { y: 30 },
  "fade-down": { y: -30 },
  "fade-left": { x: 30 },
  "fade-right": { x: -30 },
};

/**
 * Smooth scrolling (Lenis) + the scroll-reveal animations of the original
 * template, driven by the same class names (.fade-up, .scale-up, .title-animation …).
 * Mounted once in the root layout, re-runs the reveals on every route change.
 */
export default function PageEffects() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const previousPath = useRef(pathname);

  // Remember where the visitor was on every page, so the Back button can return them to the same spot.
  const fromHistory = useRef(false);
  const holdSave = useRef(false); // true while a refresh is putting the visitor back where they were
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const save = () => {
      if (holdSave.current) return;
      clearTimeout(timer);
      timer = setTimeout(() => sessionStorage.setItem(`hf-scroll:${location.pathname}`, String(Math.round(window.scrollY))), 120);
    };
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("popstate", onPop);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", save);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // Refresh (or Back from another site): return to the spot the visitor was at. The page keeps
  // growing while images load, so try a few times, and stop as soon as the visitor scrolls.
  // Runs once per page load (React may run it twice in development, which is harmless).
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const saved = Number(sessionStorage.getItem(`hf-scroll:${location.pathname}`));
    if (!((nav?.type === "reload" || nav?.type === "back_forward") && saved > 0)) return;

    history.scrollRestoration = "manual";
    holdSave.current = true;
    let stop = false;
    const cancel = () => {
      stop = true;
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, cancel, { once: true, passive: true }));
    const timers = [0, 250, 700, 1400, 2200].map((ms) =>
      setTimeout(() => {
        if (stop) return;
        lenisRef.current?.scrollTo(saved, { immediate: true, force: true });
        window.scrollTo({ top: saved, left: 0, behavior: "instant" });
      }, ms),
    );
    const done = setTimeout(() => {
      holdSave.current = false;
    }, 2400);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
      holdSave.current = false;
      events.forEach((e) => window.removeEventListener(e, cancel));
    };
  }, []);

  // Every new page starts at the top (Lenis keeps its own scroll position, so Next's default
  // scroll-to-top is not enough). Going Back/Forward restores the saved position instead.
  useEffect(() => {
    if (previousPath.current === pathname) return; // first load of the document: nothing changed
    previousPath.current = pathname;

    const goTo = (y: number) => {
      lenisRef.current?.scrollTo(y, { immediate: true, force: true });
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
    };
    if (fromHistory.current) {
      fromHistory.current = false;
      const saved = Number(sessionStorage.getItem(`hf-scroll:${pathname}`));
      if (saved > 0) {
        // The page may still be growing (images), so try a few times.
        const timers = [0, 150, 500].map((ms) => setTimeout(() => goTo(saved), ms));
        return () => timers.forEach(clearTimeout);
      }
    }
    goTo(0);
  }, [pathname]);

  // Smooth scroll — created once.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis();
    lenisRef.current = lenis;
    scrollControl.register(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      scrollControl.register(null);
    };
  }, []);

  // Scroll reveals — re-created per page.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const ctx = gsap.context(() => {
      // fade-up / fade-down / fade-left / fade-right
      Object.entries(FADE_FROM).forEach(([className, from]) => {
        gsap.utils.toArray<HTMLElement>(`.${className}`).forEach((el) => {
          // Template delays (up to 600ms) made text feel slow, so they are capped.
          const delay = Math.min(parseFloat(el.dataset.delay ?? "") / 1000 || 0, 0.12);
          gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
            delay,
            ...from,
          });
        });
      });

      // scale-up inside .scale-wrapper (desktop / tablet only, as in the template)
      if (window.innerWidth > 576) {
        gsap.utils.toArray<HTMLElement>(".scale-wrapper .scale-up").forEach((el) => {
          gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 100%", once: true },
            opacity: 0,
            y: 60,
            scale: 0.9,
            duration: 0.6,
          });
        });
      }

      // split-text headline reveal
      document.fonts.ready.then(() => {
        if (cancelled) return;
        ctx.add(() => {
          // Headings only: splitting body paragraphs into lines/chars can clip long text.
          gsap
            .utils.toArray<HTMLElement>(".title-animation")
            .filter((el) => el.tagName !== "P")
            .forEach((el) => {
              // autoSplit re-splits (and re-creates the animation) whenever the width or fonts change.
              SplitText.create(el, {
                type: "lines, chars",
                linesClass: "split-parent",
                charsClass: "split-child",
                autoSplit: true,
                onSplit(self) {
                  const tl = gsap.timeline({
                    scrollTrigger: { trigger: el, start: "top 95%", toggleActions: "play none none none" },
                  });
                  tl.from(self.lines, { duration: 0.45, yPercent: 100, stagger: 0.05, ease: "power2.out" });
                  tl.from(self.chars, { duration: 0.45, y: 60, autoAlpha: 0, stagger: 0, ease: "power2.out" }, "-=0.45");
                  return tl;
                },
              });
            });
          ScrollTrigger.refresh();
        });
      });
    });

    // Images and fonts change the page height after the triggers were measured. Re-measure
    // so reveal animations never stay hidden and smooth scrolling knows the real page length.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const remeasure = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        ScrollTrigger.refresh();
        lenisRef.current?.resize();
      }, 100);
    };
    const observer = new ResizeObserver(remeasure);
    observer.observe(document.body);
    window.addEventListener("load", remeasure);
    const early = [setTimeout(remeasure, 400), setTimeout(remeasure, 1500)];

    return () => {
      cancelled = true;
      clearTimeout(timer);
      early.forEach(clearTimeout);
      observer.disconnect();
      window.removeEventListener("load", remeasure);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
