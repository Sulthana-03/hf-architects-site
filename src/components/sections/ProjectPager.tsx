import Link from "next/link";
import Img from "@/components/ui/Img";
import { projectName, type Project } from "@/data/projects";

/** Previous / next project links at the end of a project page. */
export default function ProjectPager({ prev, next }: { prev: Project; next: Project }) {
  return (
    <nav className="pd-pager" aria-label="More projects">
      {[
        { project: prev, label: "Previous Project", dir: "prev" },
        { project: next, label: "Next Project", dir: "next" },
      ].map(({ project, label, dir }) => (
        <Link key={dir} href={`/projects/${project.slug}`} className={`pd-pager__link pd-pager__link--${dir}`} rel={dir}>
          <Img src={project.image} alt="" sizes="(max-width: 767px) 100vw, 50vw" />
          <span className="pd-pager__text">
            <span className="pd-pager__label">
              {dir === "prev" && <i className="ph ph-arrow-left" aria-hidden="true"></i>}
              {label}
              {dir === "next" && <i className="ph ph-arrow-right" aria-hidden="true"></i>}
            </span>
            <span className="pd-pager__title">{projectName(project)}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
