"use client";

import { useEffect, useState } from "react";

/** Intro logo animation. Rendered on the server so there is no flash of content. */
export default function Preloader() {
  const [loaded, setLoaded] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let hide: ReturnType<typeof setTimeout>;
    let remove: ReturnType<typeof setTimeout>;

    const finish = () => {
      // keep the logo animation visible for a moment, then fade out
      hide = setTimeout(() => setLoaded(true), 1500);
      remove = setTimeout(() => setGone(true), 2100);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`preloader${loaded ? " preloader-loaded" : ""}`} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/HF-logo.svg" alt="" />
        </div>
      </div>
    </div>
  );
}
