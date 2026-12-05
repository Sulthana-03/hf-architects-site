"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Img from "@/components/ui/Img";
import type { GalleryImage } from "@/data/projects";

/** Responsive image grid with an accessible full-screen lightbox. */
export default function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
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

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <section className="pd-section pd-gallery" aria-labelledby="pd-gallery-title">
      <div className="pd-container">
        <div className="pd-section-head fade-up">
          <span className="pd-eyebrow">Gallery</span>
          <h2 id="pd-gallery-title" className="pd-heading">
            {title} — gallery
          </h2>
          <p className="pd-gallery__intro">{count} views of this project. Select any photo to enlarge it.</p>
        </div>

        <ul className="pd-gallery__grid">
          {images.map((img, i) => (
            <li key={img.image} className={`pd-gallery__item pd-gallery__item--${i + 1}`}>
              <button type="button" onClick={() => show(i)} aria-label={`Open photo ${i + 1} of ${count}: ${img.alt}`}>
                <Img src={img.image} alt={img.alt} sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 40vw" />
                {i === 0 && <span className="pd-gallery__badge">Main image</span>}
                <span className="pd-gallery__cap" aria-hidden="true">
                  <span>{title}</span>
                  <span>
                    {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                </span>
                <span className="pd-gallery__zoom" aria-hidden="true">
                  <i className="ph ph-arrow-up-right"></i>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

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
              <span>
                {open + 1} / {count}
              </span>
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
