import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import JsonLd from "@/components/seo/JsonLd";
import ProjectGrid from "@/components/sections/ProjectGrid";
import { listedProjects, projectName } from "@/data/projects";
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
          itemListElement: listedProjects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/projects/${p.slug}`),
            name: projectName(p),
          })),
        }}
      />
      <PageBanner title="Projects" crumb="Projects" image="/images/projects/project-2.webp" />

      <ProjectGrid />
    </>
  );
}
