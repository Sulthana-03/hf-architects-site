"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Img from "@/components/ui/Img";
import { permitGroups } from "@/data/services";

const logos = [
  { src: "/images/permits/permit-municipality.webp", alt: "Kuwait Municipality" },
  { src: "/images/permits/permit-electricity.webp", alt: "Ministry of Electricity & Water & Renewable Energy" },
  { src: "/images/permits/permit-firefighting.webp", alt: "Kuwait Fire Force" },
];

/** Three authority logos on top; selecting one drops down its permit list. */
export default function PermitServices() {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (open + dir + permitGroups.length) % permitGroups.length;
    setOpen(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="pm-section" aria-labelledby="pm-title">
      <div className="pd-container">
        <header className="pm-head">
          <span className="pd-eyebrow">Government approvals</span>
          <h2 id="pm-title" className="pd-heading">Engineering Permit Services</h2>
        </header>

        <div className="pm-logos" role="tablist" aria-label="Permit authorities">
          {permitGroups.map((group, i) => (
            <button
              key={group.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`pm-tab-${i}`}
              aria-selected={open === i}
              aria-controls={`pm-panel-${i}`}
              tabIndex={open === i ? 0 : -1}
              className={`pm-logo${open === i ? " is-open" : ""}`}
              onClick={() => setOpen(i)}
              onKeyDown={onKeyDown}
            >
              <Img src={logos[i].src} alt={logos[i].alt} sizes="(max-width: 767px) 100vw, 33vw" />
              <span className="pm-logo__cta">
                {group.items.length} permits <i aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        {permitGroups.map((group, i) => (
          <div
            key={group.title}
            role="tabpanel"
            id={`pm-panel-${i}`}
            aria-labelledby={`pm-tab-${i}`}
            hidden={open !== i}
            className="pm-panel"
          >
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
