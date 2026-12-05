import Img from "@/components/ui/Img";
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
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
