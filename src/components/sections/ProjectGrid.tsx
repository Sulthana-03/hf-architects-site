"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import Img from "@/components/ui/Img";
import { listedProjects, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", "Commercial", "Residential", "Graphics"];

/**
 * Projects page body: category buttons above an edge-to-edge grid of project photo tiles.
 * "All" shows every listed project; a category shows only its own. The choice is kept in the
 * address (/projects#residential), so Back from a project returns to the same category.
 */
export default function ProjectGrid() {
  const [active, setActive] = useState<Filter>("All");

  useLayoutEffect(() => {
    const fromAddress = () =>
      setActive(filters.find((f) => `#${f.toLowerCase()}` === window.location.hash) ?? "All");
    fromAddress();
    window.addEventListener("hashchange", fromAddress);
    return () => window.removeEventListener("hashchange", fromAddress);
  }, []);

  const select = (filter: Filter) => {
    setActive(filter);
    const path = window.location.pathname;
    history.replaceState(history.state, "", filter === "All" ? path : `${path}#${filter.toLowerCase()}`);
  };

  const shown = active === "All" ? listedProjects : listedProjects.filter((p) => p.category === active);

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
