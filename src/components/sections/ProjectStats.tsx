import { projectLocation, type Project } from "@/data/projects";

/** Dark fact strip right under the hero: location, year, area, status, client. */
export default function ProjectStats({ project }: { project: Project }) {
  const facts: [string, string][] = [
    ["Location", projectLocation(project)],
    ["Year", project.year],
    ["Area", project.area],
    ["Status", project.status],
    ["Client", project.client],
  ];

  return (
    <section className="pd-stats" aria-label="Project facts">
      <div className="pd-container">
        <dl className="pd-stats__grid">
          {facts.map(([label, value]) => (
            <div key={label} className="pd-stats__item fade-up">
              <dt className="pd-stats__label">{label}</dt>
              <dd className="pd-stats__value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
