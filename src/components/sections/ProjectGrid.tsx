import Link from "next/link";
import Img from "@/components/ui/Img";
import { projectLocation, projects, type ProjectCategory } from "@/data/projects";

const groups: { category: ProjectCategory; id: string; title: string; text: string }[] = [
  {
    category: "Commercial",
    id: "commercial",
    title: "Commercial",
    text: "Hospitality, cultural and civic buildings designed to welcome people and work hard for the organisations inside them.",
  },
  {
    category: "Residential",
    id: "residential",
    title: "Residential",
    text: "Homes, townhouses and living spaces shaped around how families live, with warm materials and generous light.",
  },
  {
    category: "Graphics",
    id: "graphics",
    title: "Graphics",
    text: "Models, elevations and facade graphics that explain a design clearly and give buildings a visual identity.",
  },
];

/** Projects page body: three categories, each with its three projects. */
export default function ProjectGrid() {
  return (
    <section className="pj-section">
      <div className="pd-container">
        <nav className="pj-jump" aria-label="Project categories">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              {g.title}
            </a>
          ))}
        </nav>

        {groups.map((group) => (
          <div key={group.id} id={group.id} className="pj-group">
            <header className="pj-group__head">
              <h2>{group.title}</h2>
              <p>{group.text}</p>
            </header>
            <div className="pj-cards">
              {projects
                .filter((p) => p.category === group.category)
                .map((project) => (
                  <Link key={project.slug} href={`/projects/${project.slug}`} className="pj-card">
                    <span className="pj-card__media">
                      <Img src={project.hero} alt={project.alt} sizes="(max-width: 767px) 100vw, 33vw" />
                    </span>
                    <span className="pj-card__body">
                      <span className="pj-card__place">{projectLocation(project)}</span>
                      <h3>
                        {project.title[0]} {project.title[1]}
                      </h3>
                      <span className="pj-card__more">View project</span>
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
