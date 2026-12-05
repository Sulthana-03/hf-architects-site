import { ButtonLink } from "@/components/ui/Button";
import Img from "@/components/ui/Img";

export default function CtaSection() {
  return (
    <section className="cta-section">
      <Img src="/images/project-2.webp" alt="" sizes="100vw" />

      <div className="cta-content">
        <p>Ready to Create?</p>

        <h2>Let&apos;s Build Something Timeless.</h2>

        <div className="hero-three__cta">
          <ButtonLink href="/contact" variant="quinary">
            Start a Project
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
