import Link from "next/link";
import Img from "@/components/ui/Img";
import { services } from "@/data/services";

/** Services shown on the home page tiles: their image also carries a button to the full page. */
const featured = new Set(["commercial-design", "residential-design", "graphic-design"]);

/** Alternating image / text rows listing every service. */
export default function ProcessList() {
  return (
    <section className="process-section">
      <div className="process-container">
        {services.map((service) => (
          <div key={service.slug} className="process-item">
            <div className="process-image">
              <Img src={service.image} alt={service.title} sizes="(max-width: 768px) 100vw, 50vw" />
              {featured.has(service.slug) && (
                <Link href={`/services/${service.slug}`} className="process-image__btn" aria-label={`Explore ${service.title}`}>
                  Explore <i aria-hidden="true">→</i>
                </Link>
              )}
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
