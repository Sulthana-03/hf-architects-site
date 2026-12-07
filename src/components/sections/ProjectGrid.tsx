"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import Img from "@/components/ui/Img";
import { listedProjects, type ProjectCategory } from "@/data/projects";

const filters: ProjectCategory[] = ["Commercial", "Residential", "Graphics"];

// Order of the full grid, mixed so that neighbouring tiles are never the same category
// (four, two or one per row). A project not named here goes to the end.
const mixedOrder = [
  "modern-hotel",
  "residential-care-project",
  "city-massing-model",
  "concert-hall",
  "modern-livingroom-new-york",
  "elevation-studies",
  "national-library",
  "townhouse-design",
];
const rank = (slug: string) => (mixedOrder.indexOf(slug) + 1 || mixedOrder.length + 1);
const mixed = [...listedProjects].sort((a, b) => rank(a.slug) - rank(b.slug));

// Set once the grid has been built in this browser document (survives in-site navigation).
let documentHandled = false;

/**
 * Projects page body: category buttons above an edge-to-edge grid of project photo tiles.
 * With no button selected every listed project shows; a category shows only its own, and clicking
 * it again shows everything. The choice is kept in the address (/projects#residential), so Back
 * from a project returns to the same category. Refreshing the page shows everything again.
 */
export default function ProjectGrid() {
  const [active, setActive] = useState<ProjectCategory | null>(null);

  useLayoutEffect(() => {
    // The browser reports "reload" for the whole visit after a refresh, so only the first build
    // counts, and only if the page that was refreshed is this one.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (!documentHandled && nav?.type === "reload" && new URL(nav.name).pathname === window.location.pathname) {
      history.replaceState(history.state, "", window.location.pathname);
    }
    documentHandled = true;

    const fromAddress = () =>
      setActive(filters.find((f) => `#${f.toLowerCase()}` === window.location.hash) ?? null);
    fromAddress();
    window.addEventListener("hashchange", fromAddress);
    return () => window.removeEventListener("hashchange", fromAddress);
  }, []);

  const select = (filter: ProjectCategory) => {
    const next = filter === active ? null : filter;
    setActive(next);
    const path = window.location.pathname;
    history.replaceState(history.state, "", next ? `${path}#${next.toLowerCase()}` : path);
  };

  const shown = active ? listedProjects.filter((p) => p.category === active) : mixed;

  return (
    <section className="pjt-section">
      <div className="pjt-labels" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button key={filter} type="button" aria-pressed={active === filter} onClick={() => select(filter)}>
            {filter}
          </button>
        ))}
      </div>

      <div className="pjt-grid">
        {shown.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="pjt-tile">
            <Img
              src={project.image}
              alt={project.alt}
              sizes="(max-width: 575px) 100vw, (max-width: 1199px) 50vw, 33vw"
            />
            <h2 className="pjt-title">
              <span>{project.title[0]}</span> <span>{project.title[1]}</span>
            </h2>
            <span className="pjt-category">{project.category}</span>
            <span className="pjt-more" aria-hidden="true">
              Discover
              <br />
              More
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
