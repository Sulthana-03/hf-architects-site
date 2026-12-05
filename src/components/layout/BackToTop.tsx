"use client";

import { scrollControl } from "@/lib/scroll-lock";

export default function BackToTop() {
  return (
    <button
      className="back-to-top"
      type="button"
      aria-label="back to top"
      title="back to top"
      onClick={() => scrollControl.toTop()}
    >
      Back to Top <i className="ph ph-arrow-up"></i>
    </button>
  );
}
