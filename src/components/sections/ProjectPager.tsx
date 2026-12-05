import Link from "next/link";
import Img from "@/components/ui/Img";
import { projectName, type Project } from "@/data/projects";

/** Previous / next project boxes at the end of a project page. */
export default function ProjectPager({ prev, next }: { prev: Project; next: Project }) {
  return (
    <nav className="pd-pager" aria-label="More projects">
      <div className="pd-container pd-pager__grid">
        {[
          { project: prev, label: "Previous Project", dir: "prev" },
          { project: next, label: "Next Project", dir: "next" },
        ].map(({ project, label, dir }) => (
          <Link key={dir} href={`/projects/${project.slug}`} className={`pd-pager__link pd-pager__link--${dir}`} rel={dir}>
            <span className="pd-pager__thumb">
              <Img src={project.image} alt="" sizes="(max-width: 767px) 40vw, 18vw" />
            </span>
            <span className="pd-pager__text">
              <span className="pd-pager__label">
                {dir === "prev" && <i className="ph ph-arrow-left" aria-hidden="true"></i>}
                {label}
                {dir === "next" && <i className="ph ph-arrow-right" aria-hidden="true"></i>}
              </span>
              <span className="pd-pager__title">{projectName(project)}</span>
              <span className="pd-pager__cat">{project.category}</span>
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
