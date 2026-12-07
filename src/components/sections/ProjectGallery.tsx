"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { scrollControl } from "@/lib/scroll-lock";
import Img from "@/components/ui/Img";
import type { GalleryImage } from "@/data/projects";

/** Sideways-scrolling photo gallery with an accessible full-screen viewer. */
export default function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const track = useRef<HTMLUListElement>(null);
  const count = images.length;

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)), [count]);

  const scrollBy = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    // past the last photo go back to the first, and the other way round
    if (dir > 0 && el.scrollLeft >= end - 2) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && el.scrollLeft <= 2) el.scrollTo({ left: end, behavior: "smooth" });
    // otherwise one full screen of photos at a time
    else el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    scrollControl.lock();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      scrollControl.unlock();
    };
  }, [open, close, step]);

  return (
    <section className="pd-section pd-gallery" aria-labelledby="pd-gallery-title">
      <div className="pd-container">
        <div className="pd-gallery__head fade-up">
          <div>
            <span className="pd-eyebrow">Gallery</span>
            <h2 id="pd-gallery-title" className="pd-heading">
              {title} — gallery
            </h2>
          </div>
          <div className="pd-gallery__arrows">
            <button type="button" aria-label="Scroll gallery left" onClick={() => scrollBy(-1)}>
              <i className="ph ph-arrow-left" aria-hidden="true"></i>
            </button>
            <button type="button" aria-label="Scroll gallery right" onClick={() => scrollBy(1)}>
              <i className="ph ph-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>

      <ul ref={track} className="pd-gallery__track" tabIndex={0} aria-label={`${title} photos`}>
        {images.map((img, i) => (
          <li key={img.image} className="pd-gallery__slide">
            <button type="button" onClick={() => show(i)} aria-label={`Enlarge photo: ${img.alt}`}>
              <Img src={img.image} alt={img.alt} sizes="(max-width: 767px) 80vw, 40vw" />
              <span className="pd-gallery__zoom" aria-hidden="true">
                <i className="ph ph-arrow-up-right"></i>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div className="pd-lightbox" role="dialog" aria-modal="true" aria-label={`${title} photo viewer`} onClick={close}>
          <button ref={closeRef} type="button" className="pd-lightbox__close" aria-label="Close viewer" onClick={close}>
            <i className="ti ti-x"></i>
          </button>
          <button
            type="button"
            className="pd-lightbox__nav pd-lightbox__nav--prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            <i className="ph ph-arrow-left"></i>
          </button>
          <figure className="pd-lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <Img src={images[open].image} alt={images[open].alt} sizes="100vw" />
            <figcaption>
              <span>{images[open].alt}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="pd-lightbox__nav pd-lightbox__nav--next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            <i className="ph ph-arrow-right"></i>
          </button>
        </div>
      )}
    </section>
  );
}
