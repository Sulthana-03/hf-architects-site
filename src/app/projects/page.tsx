import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import JsonLd from "@/components/seo/JsonLd";
import ProjectGrid from "@/components/sections/ProjectGrid";
import { projectName, projects } from "@/data/projects";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Explore selected architecture and interior design projects by HF Architects: residences, hospitality, cultural and civic buildings, and refined living spaces.",
  path: "/projects",
  image: "/images/projectnew1.webp",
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
      <PageBanner title="Projects" crumb="Projects" />

      <section className="pd-intro">
        <div className="pd-container pd-intro__inner fade-up">
          <span className="pd-eyebrow">Selected Work</span>
          <h2 className="pd-heading">Spaces designed to inspire and endure</h2>
          <p className="pd-text">
            From private residences and boutique hotels to cultural landmarks and carefully styled interiors, every
            project below began with a client&apos;s vision and was shaped by thoughtful planning, honest materials and
            close attention to detail. Select a project to see its story, key features and gallery.
          </p>
        </div>
      </section>

      <ProjectGrid />
    </>
  );
}
