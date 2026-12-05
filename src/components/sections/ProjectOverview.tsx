import { ButtonLink } from "@/components/ui/Button";
import Img from "@/components/ui/Img";
import { projectName, type Project } from "@/data/projects";

/** Overview text on one side, a framed photo of the project on the other. */
export default function ProjectOverview({ project }: { project: Project }) {
  const photo = project.gallery[3] ?? project.gallery[0];

  return (
    <section className="pd-section pd-overview" aria-labelledby="pd-overview-title">
      <div className="pd-container">
        <div className="pd-overview__grid">
          <div className="pd-overview__text fade-up">
            <span className="pd-eyebrow">Project Overview</span>
            <h2 id="pd-overview-title" className="pd-heading">
              {project.tagline}
            </h2>
            {project.overview.map((paragraph) => (
              <p key={paragraph} className="pd-text">
                {paragraph}
              </p>
            ))}

            <ul className="pd-overview__tags" aria-label="Services provided">
              {project.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            <ButtonLink href="/contact">Start a similar project</ButtonLink>
          </div>

          <figure className="pd-overview__media fade-up" data-delay="150">
            <Img src={photo.image} alt={photo.alt} sizes="(max-width: 991px) 100vw, 42vw" />
            <figcaption className="pd-overview__badge">
              <span>{project.category}</span>
              {projectName(project)}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
