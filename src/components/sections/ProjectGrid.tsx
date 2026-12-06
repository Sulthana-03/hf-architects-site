"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Img from "@/components/ui/Img";
import { projectLocation, projects, type ProjectCategory } from "@/data/projects";

const groups: { category: ProjectCategory; id: string; title: string; text: string }[] = [
  {
    category: "Commercial",
    id: "commercial",
    title: "Commercial",
    text: "Hospitality, cultural and civic buildings designed to welcome people and work hard for the organisations inside them.",
  },
  {
    category: "Residential",
    id: "residential",
    title: "Residential",
    text: "Homes, townhouses and living spaces shaped around how families live, with warm materials and generous light.",
  },
  {
    category: "Graphics",
    id: "graphics",
    title: "Graphics",
    text: "Models, elevations and facade graphics that explain a design clearly and give buildings a visual identity.",
  },
];

/** Projects page body: category tabs (Commercial first); only the selected category's projects are shown. */
export default function ProjectGrid() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Deep links such as /projects#residential open that tab.
  useEffect(() => {
    const index = groups.findIndex((g) => `#${g.id}` === window.location.hash);
    if (index > 0) setActive(index);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + groups.length) % groups.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="pj-section">
      <div className="pd-container">
        <div className="pj-jump" role="tablist" aria-label="Project categories">
          {groups.map((g, i) => (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`pj-tab-${g.id}`}
              aria-selected={active === i}
              aria-controls={`pj-panel-${g.id}`}
              tabIndex={active === i ? 0 : -1}
              className={active === i ? "is-active" : undefined}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
            >
              {g.title}
            </button>
          ))}
        </div>

        {groups.map((group, i) => (
          <div
            key={group.id}
            id={`pj-panel-${group.id}`}
            role="tabpanel"
            aria-labelledby={`pj-tab-${group.id}`}
            hidden={active !== i}
            className="pj-group"
          >
            <header className="pj-group__head">
              <h2>{group.title}</h2>
            </header>
            <div className="pj-cards">
              {projects
                .filter((p) => p.category === group.category)
                .map((project) => (
                  <Link key={project.slug} href={`/projects/${project.slug}`} className="pj-card">
                    <span className="pj-card__media">
                      <Img src={project.hero} alt={project.alt} sizes="(max-width: 767px) 100vw, 33vw" />
                    </span>
                    <span className="pj-card__body">
                      <span className="pj-card__place">{projectLocation(project)}</span>
                      <h3>
                        {project.title[0]} {project.title[1]}
                      </h3>
                      <span className="pj-card__more">View project</span>
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
