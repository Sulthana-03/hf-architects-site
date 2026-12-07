"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import imageSizes from "@/data/image-sizes.json";
import { listedProjects } from "@/data/projects";
import { services } from "@/data/services";
import { navLinks } from "@/data/site";

const MAX_PARALLEL = 8;

/**
 * As soon as the site starts, downloads every other page (HTML/JS data) and every site
 * image in parallel with the current page, at low priority so it never slows the page the
 * visitor is looking at. The whole site is in the browser before they click anything.
 * Skipped on data-saver mode and slow (2G) connections.
 */
export default function Prefetcher() {
  const router = useRouter();

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;

    let cancelled = false;
    const start = () =>
      setTimeout(() => {
        if (cancelled) return;

        // 1. Every page: nav pages, each service and each project.
        const pages = [
          ...navLinks.map((l) => l.href),
          ...services.map((s) => `/services/${s.slug}`),
          ...listedProjects.map((p) => `/projects/${p.slug}`),
        ];
        for (const href of new Set(pages)) router.prefetch(href);

        // 2. Every image, several in parallel, at low priority.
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
      }, 0);

    // Start straight away, in parallel with the current page: low-priority requests never
    // block the page's own files, so everything keeps downloading while the visitor reads.
    start();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return null;
}
