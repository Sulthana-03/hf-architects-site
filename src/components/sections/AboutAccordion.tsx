"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Img from "@/components/ui/Img";
import { aboutBlocks } from "@/data/about";

const facts = ["Established 2008", "Based in Kuwait", "Multidisciplinary practice"];

/** About page: heading, key facts and four tabs (story, philosophy, expertise, approach), each with its own photo. */
export default function AboutAccordion() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (next: number) => {
    const index = (next + aboutBlocks.length) % aboutBlocks.length;
    setActive(index);
    tabs.current[index]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      move(active + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      move(active - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      move(0);
    } else if (e.key === "End") {
      e.preventDefault();
      move(aboutBlocks.length - 1);
    }
  };

  return (
    <section className="ab-section" aria-labelledby="ab-title">
      <div className="pd-container">
        <header className="ab-head">
          <span className="pd-eyebrow">About HF Architects</span>
          <h2 id="ab-title" className="pd-heading">
            We Shape Spaces. <span>We Create Experiences.</span>
          </h2>
          <ul className="ab-facts">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </header>

        <div className="ab-tabs" role="tablist" aria-label="About HF Architects">
          {aboutBlocks.map((block, i) => (
            <button
              key={block.number}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ab-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`ab-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              className={`ab-tab${active === i ? " is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
            >
              <span className="ab-tab__label">{block.title}</span>
            </button>
          ))}
        </div>

        {aboutBlocks.map((block, i) => (
          <div
            key={block.number}
            role="tabpanel"
            id={`ab-panel-${i}`}
            aria-labelledby={`ab-tab-${i}`}
            hidden={active !== i}
            className="ab-panel"
          >
            <figure className="ab-figure">
              <Img src={block.image} alt={block.alt} sizes="(max-width: 767px) 100vw, 44vw" />
            </figure>
            <div className="ab-copy">
              <h3>{block.title}</h3>
              <p>{block.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
