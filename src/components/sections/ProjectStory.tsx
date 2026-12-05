import { projectName, type Project } from "@/data/projects";

/** Challenge / Approach / Result: sticky heading on the left, three wide numbered rows on the right. */
export default function ProjectStory({ project }: { project: Project }) {
  const story = [
    { label: "The Challenge", text: project.challenge },
    { label: "Our Approach", text: project.approach },
    { label: "The Result", text: project.result },
  ];

  return (
    <section className="pd-section pd-story" aria-labelledby="pd-story-title">
      <div className="pd-container">
        <div className="pd-story__layout">
          <div className="pd-story__intro fade-up">
            <span className="pd-eyebrow">Design Story</span>
            <h2 id="pd-story-title" className="pd-heading">
              From brief to built
            </h2>
            <p className="pd-text">
              How the idea behind {projectName(project)} moved from the first conversation with the client to the
              finished design.
            </p>
          </div>

          <ol className="pd-story__list">
            {story.map((item, i) => (
              <li key={item.label} className="pd-story__row fade-up" data-delay={i * 120}>
                <span className="pd-story__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pd-story__body">
                  <h3>{item.label}</h3>
                  <p className="pd-text">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
