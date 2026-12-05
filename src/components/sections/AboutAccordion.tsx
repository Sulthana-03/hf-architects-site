"use client";

import { useState } from "react";
import { aboutBlocks } from "@/data/about";

export default function AboutAccordion() {
  const [active, setActive] = useState(0);

  return (
    <section className="services-section">
      <div className="container">
        <div className="services-layout">
          <div className="services-heading">
            <h2>
              We Shape Spaces.
              <br />
              We Create Experiences.
            </h2>
          </div>

          <div className="services-list">
            {aboutBlocks.map((block, i) => (
              <div
                key={block.number}
                className={`service-item${active === i ? " active" : ""}`}
                role="button"
                tabIndex={0}
                aria-expanded={active === i}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              >
                <div className="service-number">{block.number}</div>
                <div className="service-content">
                  <h3>{block.title}</h3>
                  <p>{block.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
