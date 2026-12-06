"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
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

const STORE_KEY = "hf-projects-tab";
let documentHandled = false;

/** Projects page body: category tabs (Commercial first); only the selected category's projects are shown. */
export default function ProjectGrid() {
  const [active, setActive] = useState(0);
  // True until the remembered tab is applied, so the restore itself never animates or flashes.
  const [restoring, setRestoring] = useState(true);
  // The fade-in only plays when the visitor clicks a tab, never when a remembered tab is restored.
  const [animate, setAnimate] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Which tab opens: a deep link (/projects#residential) first, then the tab the visitor was on
  // before opening a project (remembered for this browser session), otherwise Commercial.
  // A page refresh always starts again from Commercial.
  useLayoutEffect(() => {
    // The browser keeps reporting "reload" for the whole visit after a refresh, so only the first
    // time this page is built after that refresh counts; later visits (Back) must keep the tab.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const firstBuild = !documentHandled;
    documentHandled = true;
    if (firstBuild && nav?.type === "reload") {
      sessionStorage.removeItem(STORE_KEY);
      if (window.location.hash) history.replaceState(history.state, "", window.location.pathname);
    }

    const fromHash = groups.findIndex((g) => `#${g.id}` === window.location.hash);
    const saved = Number(sessionStorage.getItem(STORE_KEY));
    const index = fromHash >= 0 ? fromHash : Number.isInteger(saved) && saved > 0 && saved < groups.length ? saved : 0;
    if (index > 0) setActive(index);
    // Animations come back after the first painted frames.
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setRestoring(false)));

    // Editing the address to another category (e.g. #graphics) switches the tab too.
    const onHash = () => {
      const i = groups.findIndex((g) => `#${g.id}` === window.location.hash);
      if (i >= 0) setActive(i);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const select = (index: number) => {
    setAnimate(true);
    setActive(index);
    sessionStorage.setItem(STORE_KEY, String(index));
    // Keep the address in step so the link can be shared: /projects#residential (Commercial = plain /projects).
    history.replaceState(history.state, "", index === 0 ? window.location.pathname : `#${groups[index].id}`);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + groups.length) % groups.length;
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className={`pj-section${restoring ? " pj-restoring" : ""}${animate ? " pj-animate" : ""}`}>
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
              onClick={() => select(i)}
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
