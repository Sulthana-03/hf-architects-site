import Img from "@/components/ui/Img";
import { ButtonLink } from "@/components/ui/Button";
import type { CategoryContent } from "@/data/categories";

/** Lower half of the Commercial / Residential / Graphics pages: photo cards, numbered steps and a closing call to action. */
export default function CategoryDetail({ content }: { content: CategoryContent }) {
  return (
    <>
      <section className="cat-cards" aria-labelledby="cat-cards-title">
        <div className="pd-container">
          <div className="cat-head fade-up">
            <span className="pd-eyebrow">What we design</span>
            <h2 id="cat-cards-title" className="pd-heading">
              {content.cardsHeading}
            </h2>
            <p className="pd-text">{content.cardsIntro}</p>
          </div>

          <ul className="cat-grid">
            {content.cards.map((card) => (
              <li key={card.title} className="cat-card fade-up">
                <div className="cat-card__media">
                  <Img src={card.image} alt={card.alt} sizes="(max-width: 767px) 100vw, 33vw" />
                </div>
                <div className="cat-card__body">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cat-steps" aria-labelledby="cat-steps-title">
        <div className="pd-container">
          <div className="cat-head cat-head--light fade-up">
            <span className="pd-eyebrow">Our approach</span>
            <h2 id="cat-steps-title" className="pd-heading">
              {content.stepsHeading}
            </h2>
          </div>
          <ol className="cat-steps__list">
            {content.steps.map((step, i) => (
              <li key={step.title} className="cat-step fade-up">
                <span className="cat-step__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cat-close">
        <div className="pd-container cat-close__inner fade-up">
          <h2 className="pd-heading">Let&apos;s talk about your project</h2>
          <p className="pd-text">{content.closing}</p>
          <ButtonLink href="/contact">Start a conversation</ButtonLink>
        </div>
      </section>
    </>
  );
}
