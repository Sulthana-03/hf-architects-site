"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import imageSizes from "@/data/image-sizes.json";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { navLinks } from "@/data/site";

const MAX_PARALLEL = 3;

/**
 * Once the current page has finished loading and the browser is idle, quietly
 * downloads every other page (HTML/JS data) and every site image in the
 * background, so moving around the site feels instant.
 * Skipped on data-saver mode and slow (2G) connections.
 */
export default function Prefetcher() {
  const router = useRouter();

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;

    let cancelled = false;
    const idle = (cb: () => void) =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 3000 }) : setTimeout(cb, 1500);

    const start = () =>
      idle(() => {
        if (cancelled) return;

        // 1. Every page: nav pages, each service and each project.
        const pages = [
          ...navLinks.map((l) => l.href),
          ...services.map((s) => `/services/${s.slug}`),
          ...projects.map((p) => `/projects/${p.slug}`),
        ];
        for (const href of new Set(pages)) router.prefetch(href);

        // 2. Every image, a few at a time so it never competes with what the visitor is doing.
        const queue = Object.keys(imageSizes);
        const next = () => {
          if (cancelled) return;
          const src = queue.shift();
          if (!src) return;
          const img = new Image();
          img.fetchPriority = "low";
          img.decoding = "async";
          img.onload = img.onerror = next;
          img.src = src;
        };
        for (let i = 0; i < MAX_PARALLEL; i++) next();
      });

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, [router]);

  return null;
}
