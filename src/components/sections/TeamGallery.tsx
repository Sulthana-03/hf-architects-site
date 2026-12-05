"use client";

import { useState } from "react";
import Img from "@/components/ui/Img";
import { team } from "@/data/about";

export default function TeamGallery() {
  const [active, setActive] = useState(0);

  return (
    <section className="team-section">
      <div className="container">
        <div className="team-heading">
          <h3>Professional Team</h3>
        </div>

        <div className="team-gallery">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`team-card${active === i ? " active" : ""}`}
              role="button"
              tabIndex={0}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
            >
              <Img src={member.image} alt={member.name} sizes="(max-width: 768px) 100vw, 40vw" />

              <div className="team-info">
                <span>{member.role}</span>
                <h3>{member.name}</h3>
                <div className="team-social">
                  <a href="#">FB</a>
                  <a href="#">TW</a>
                  <a href="#">BE</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
