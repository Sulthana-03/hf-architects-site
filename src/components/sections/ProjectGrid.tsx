import Link from "next/link";
import Img from "@/components/ui/Img";
import { listedProjects } from "@/data/projects";

const labels = ["Commercial", "Residential", "Graphics"];

/**
 * Projects page body: the category pills (labels only, they do not filter) above an
 * edge-to-edge grid of the listed projects, each a full photo tile with its name over it.
 */
export default function ProjectGrid() {
  return (
    <section className="pjt-section">
      <ul className="pjt-labels" aria-label="Project categories">
        {labels.map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>

      <div className="pjt-grid">
        {listedProjects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="pjt-tile">
            <Img
              src={project.image}
              alt={project.alt}
              sizes="(max-width: 575px) 100vw, (max-width: 1199px) 50vw, 25vw"
            />
            <h2 className="pjt-title">
              <span>{project.title[0]}</span> <span>{project.title[1]}</span>
            </h2>
            <span className="pjt-category">{project.category}</span>
            <span className="pjt-more" aria-hidden="true">
              Discover
              <br />
              More
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
