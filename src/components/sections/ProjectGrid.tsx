"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import Img from "@/components/ui/Img";
import { listedProjects, type ProjectCategory } from "@/data/projects";

const filters: ProjectCategory[] = ["Commercial", "Residential", "Graphics"];

/** Every listed project: the chosen category first, then the other two taking turns. */
function arrange(first: ProjectCategory) {
  const of = (category: ProjectCategory) => listedProjects.filter((p) => p.category === category);
  const [a, b] = filters.filter((f) => f !== first).map(of);
  const rest = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]])
    .flat()
    .filter(Boolean);
  return [...of(first), ...rest];
}

/** The category named in the address (/projects#graphics), otherwise Commercial. */
const fromAddress = () => filters.find((f) => `#${f.toLowerCase()}` === window.location.hash) ?? "Commercial";

// Set once the grid has been built in this browser document (survives in-site navigation).
let documentHandled = false;

/**
 * Projects page body: category buttons above an edge-to-edge grid of project photo tiles.
 * Nothing is filtered out: each button moves its own category to the front. Commercial is
 * selected when the page opens. Another choice is kept in the address (/projects#residential), so Back from a project returns to it.
 * Refreshing the page starts again from Commercial.
 */
export default function ProjectGrid() {
  // Coming back from a project, the right button is selected from the very first frame. On a full
  // page load it stays empty until the address has been read, so a wrong button never lights up.
  const [active, setActive] = useState<ProjectCategory | null>(() => (documentHandled ? fromAddress() : null));

  useLayoutEffect(() => {
    // The browser reports "reload" for the whole visit after a refresh, so only the first build
    // counts, and only if the page that was refreshed is this one.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (!documentHandled && nav?.type === "reload" && new URL(nav.name).pathname === window.location.pathname) {
      history.replaceState(history.state, "", window.location.pathname);
    }
    documentHandled = true;

    const sync = () => setActive(fromAddress());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const select = (filter: ProjectCategory) => {
    setActive(filter);
    const path = window.location.pathname;
    history.replaceState(history.state, "", filter === "Commercial" ? path : `${path}#${filter.toLowerCase()}`);
  };

  const shown = arrange(active ?? "Commercial");

  return (
    <section className="pjt-section">
      <div className="pjt-labels" role="group" aria-label="Arrange projects by category">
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
              sizes="(max-width: 575px) 100vw, (max-width: 1199px) 50vw, 25vw"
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
