"use client";

import { useState } from "react";
import { workProcess } from "@/data/services";

/** Four numbered steps; the hovered / focused / tapped one expands. */
export default function WorkProcess() {
  const [active, setActive] = useState(0);

  return (
    <div className="work-process__wrapper">
      {workProcess.map((step, i) => (
        <div
          key={step.number}
          className={`work-process__single fade-up${active === i ? " active" : ""}`}
          tabIndex={0}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(i)}
        >
          <div className="work-process__single-left">
            <h3 className="title-md fw-7">{step.number}</h3>
          </div>
          <div className="work-process__single-right">
            <h4 className="title-xxs fw-5">{step.title}</h4>
            <div className="work-process__inner-content">
              <p className="txt-light mt-20">{step.text}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
