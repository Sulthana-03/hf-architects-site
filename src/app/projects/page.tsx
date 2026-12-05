import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import JsonLd from "@/components/seo/JsonLd";
import ProjectGrid from "@/components/sections/ProjectGrid";
import { projectName, projects } from "@/data/projects";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Explore HF Architects projects in three categories: commercial buildings, residential design and architectural graphics, each with its own project pages.",
  path: "/projects",
  image: "/images/projects/projectnew1.webp",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "HF Architects projects",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/projects/${p.slug}`),
            name: projectName(p),
          })),
        }}
      />
      <PageBanner title="Projects" crumb="Projects" image="/images/projects/project-2.webp" />

      <section className="pd-intro">
        <div className="pd-container pd-intro__inner fade-up">
          <span className="pd-eyebrow">Our Projects</span>
          <h2 className="pd-heading">Commercial, residential and graphics work</h2>
          <p className="pd-text">
            Our work falls into three areas: commercial buildings that serve businesses and the public, residential
            design for homes and living spaces, and architectural graphics that explain and brand a design. Choose a
            category below, then open any project to see its story, key features and gallery.
          </p>
        </div>
      </section>

      <ProjectGrid />
    </>
  );
}
