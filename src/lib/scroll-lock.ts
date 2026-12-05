import type Lenis from "lenis";

/**
 * Shared handle on the smooth-scroll (Lenis) instance so overlays can pause it.
 * PageEffects registers the instance; the menu and photo viewer call lock()/unlock().
 */
let lenis: Lenis | null = null;

export const scrollControl = {
  register(instance: Lenis | null) {
    lenis = instance;
  },
  /** Stop the page scrolling behind an overlay. */
  lock() {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  },
  /** Give scrolling back (always safe to call, even if lock() never ran). */
  unlock() {
    document.documentElement.style.overflow = "";
    lenis?.start();
  },
  /** Smooth scroll to the top, using Lenis when it is running. */
  toTop() {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  },
};
