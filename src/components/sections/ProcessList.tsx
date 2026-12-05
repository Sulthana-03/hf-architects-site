import Img from "@/components/ui/Img";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/data/services";

/** Alternating image / text rows listing every service. */
export default function ProcessList() {
  return (
    <section className="process-section">
      <div className="process-container">
        {services.map((service) => (
          <div key={service.slug} className="process-item">
            <div className="process-image">
              <Img src={service.image} alt={service.title} sizes="(max-width: 768px) 100vw, 50vw" />
            </div>

            <div className="process-content">
              <div className="process-number">{service.number}</div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <div className="process__cta">
                <ButtonLink href={`/services/${service.slug}`} label={`More details about ${service.title}`}>
                  More Details
                </ButtonLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
