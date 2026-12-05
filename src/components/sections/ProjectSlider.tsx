"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Img from "@/components/ui/Img";
import { ButtonLink } from "@/components/ui/Button";
import type { Project } from "@/data/projects";

const GAP = 15;

function visibleCount() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 991) return 2;
  return 3;
}

export default function ProjectSlider({ items, heading = "Latest Projects" }: { items: Project[]; heading?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [offset, setOffset] = useState(0);

  const maxIndex = Math.max(0, items.length - visible);

  // Re-measure on resize so the slider stays correct on every viewport.
  const measure = useCallback(() => {
    setVisible(visibleCount());
    const card = trackRef.current?.firstElementChild as HTMLElement | undefined;
    if (card) setOffset(card.getBoundingClientRect().width + GAP);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const current = Math.min(index, maxIndex);

  return (
    <section className="selected-work" id="selected-work">
      <div className="container">
        <div className="section-top">
          <h2>{heading}</h2>
          <div className="section-line"></div>
          <div className="process__cta">
            <ButtonLink href="/projects">View All Projects</ButtonLink>
          </div>
        </div>

        <div className="project-slider">
          <div className="project-track" ref={trackRef} style={{ transform: `translateX(-${current * offset}px)` }}>
            {items.map((project, i) => (
              <div key={project.slug} className="project-card1">
                <Link href={`/projects/${project.slug}`}>
                  <div className="project-image">
                    <Img src={project.image} alt={project.alt} sizes="(max-width: 600px) 100vw, (max-width: 991px) 50vw, 33vw" />
                  </div>
                </Link>

                <div className="project-details">
                  <span className="project-number">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{project.title[0]}</h3>
                  <p>{project.category}</p>
                  <div className="process__cta">
                    <ButtonLink href={`/projects/${project.slug}`}>View Project</ButtonLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="project-navigation">
          <button type="button" aria-label="Previous projects" onClick={() => setIndex(current <= 0 ? maxIndex : current - 1)}>
            ←
          </button>
          <button type="button" aria-label="Next projects" onClick={() => setIndex(current >= maxIndex ? 0 : current + 1)}>
            →
          </button>
        </div>
      </div>
    </section>
  );
}
