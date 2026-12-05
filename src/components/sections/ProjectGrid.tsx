import Link from "next/link";
import Img from "@/components/ui/Img";
import { projects } from "@/data/projects";

export default function ProjectGrid() {
  return (
    <section className="project-listing">
      <div className="project-grid">
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="project-card">
            <Img src={project.image} alt={project.alt} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" />

            <h3 className="project-title">
              {project.title[0]}
              <br />
              {project.title[1]}
            </h3>

            <span className="project-category">{project.category}</span>

            <span className="project-zoom" aria-hidden="true">
              Discover More
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
