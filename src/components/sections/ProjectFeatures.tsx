import Img from "@/components/ui/Img";
import { projectName, type Project } from "@/data/projects";

/** Dark band: tall project photo on one side, numbered feature list on the other. */
export default function ProjectFeatures({ project }: { project: Project }) {
  const photo = project.gallery[2] ?? project.gallery[0];

  return (
    <section className="pd-section pd-features" aria-labelledby="pd-features-title">
      <div className="pd-container">
        <div className="pd-features__layout">
          <figure className="pd-features__media fade-up">
            <Img src={photo.image} alt={photo.alt} sizes="(max-width: 991px) 100vw, 42vw" />
            <figcaption>{projectName(project)}</figcaption>
          </figure>

          <div className="pd-features__body">
            <div className="pd-section-head fade-up">
              <span className="pd-eyebrow">Highlights</span>
              <h2 id="pd-features-title" className="pd-heading">
                Key features
              </h2>
            </div>

            <ul className="pd-features__list">
              {project.features.map((feature, i) => (
                <li key={feature.title} className="pd-features__item fade-up" data-delay={i * 100}>
                  <span className="pd-features__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
