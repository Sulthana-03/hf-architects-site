"use client";

export default function BackToTop() {
  return (
    <button
      className="back-to-top"
      type="button"
      aria-label="back to top"
      title="back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      Back to Top <i className="ph ph-arrow-up"></i>
    </button>
  );
}
