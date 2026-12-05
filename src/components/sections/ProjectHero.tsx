"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Img from "@/components/ui/Img";
import type { GalleryImage } from "@/data/projects";

const pad = (n: number) => String(n).padStart(2, "0");

type Props = {
  slides: GalleryImage[];
  title: string;
  category: string;
  tagline: string;
};

/** Full-width cross-fading slideshow with the project title overlaid. */
export default function ProjectHero({ slides, title, category, tagline }: Props) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setIndex((i) => (i + 1) % count), 5500);
  }, [count]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [startTimer]);

  const go = (next: number) => {
    setIndex((next + count) % count);
    startTimer();
  };

  return (
    <section className="hero-section" aria-roledescription="carousel" aria-label={`${title} photos`}>
      <div className="hero-slides">
        {slides.map((slide, i) => (
          <div key={slide.image} className={`hero-slide${i === index ? " active" : ""}`} aria-hidden={i !== index}>
            <Img src={slide.image} alt={slide.alt} priority={i === 0} sizes="100vw" />
          </div>
        ))}
      </div>

      <div className="hero-content" style={{ opacity: 1, transform: "translateY(-50%)" }}>
        <div className="hero-label">{category}</div>
        <h1>{title}</h1>
        <p>{tagline}</p>
      </div>

      <div className="hero-controls">
        <button type="button" aria-label="Next photo" onClick={() => go(index + 1)}>
          {pad(index + 1)}
        </button>
        <span></span>
        <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)}>
          {pad(((index - 1 + count) % count) + 1)}
        </button>
      </div>
    </section>
  );
}
