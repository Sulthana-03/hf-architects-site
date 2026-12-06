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
  const firstRender = useRef(true);

  // Every page change starts at the top (Lenis keeps its own scroll position, so
  // Next's default scroll-to-top is not enough). Skipped on the very first load so
  // the browser can still restore position after a refresh.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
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
