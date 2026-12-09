"use client";

import { useState } from "react";
import Img from "@/components/ui/Img";
import { permitGroups } from "@/data/services";

const logos = [
  { src: "/images/permits/permit-municipality.webp", alt: "Kuwait Municipality" },
  { src: "/images/permits/permit-electricity.webp", alt: "Ministry of Electricity & Water & Renewable Energy" },
  { src: "/images/permits/permit-firefighting.webp", alt: "Kuwait Fire Force" },
];

/** Three authority cards; selecting one opens its permit list (below the row on wide screens, right under the card on phones). */
export default function PermitServices() {
  const [open, setOpen] = useState(0);

  return (
    <section className="pm-section" aria-labelledby="pm-title">
      <div className="pd-container">
        <header className="pm-head">
          <span className="pd-eyebrow">Government approvals</span>
          <h2 id="pm-title" className="pd-heading">Engineering Permit Services</h2>
        </header>

        <div className="pm-logos">
          {permitGroups.map((group, i) => (
            <div key={group.title} className="pm-item">
              <button
                type="button"
                id={`pm-tab-${i}`}
                aria-expanded={open === i}
                aria-controls={`pm-panel-${i}`}
                className={`pm-logo${open === i ? " is-open" : ""}`}
                onClick={() => setOpen(i)}
              >
                <Img src={logos[i].src} alt={logos[i].alt} sizes="(max-width: 767px) 100vw, 33vw" />
                <span className="pm-logo__cta">
                  {group.items.length} permits <i aria-hidden="true" />
                </span>
              </button>

              <div role="region" id={`pm-panel-${i}`} aria-labelledby={`pm-tab-${i}`} hidden={open !== i} className="pm-panel" dir="rtl" lang="ar">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
