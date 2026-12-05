import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import CtaSection from "@/components/sections/CtaSection";
import ProjectGallery from "@/components/sections/ProjectGallery";
import ProjectHero from "@/components/sections/ProjectHero";
import ProjectFeatures from "@/components/sections/ProjectFeatures";
import ProjectOverview from "@/components/sections/ProjectOverview";
import ProjectPager from "@/components/sections/ProjectPager";
import ProjectStats from "@/components/sections/ProjectStats";
import ProjectStory from "@/components/sections/ProjectStory";
import { site } from "@/data/site";
import {
  getAdjacent,
  getProject,
  projectDescription,
  projectLocation,
  projectName,
  projects,
} from "@/data/projects";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: projectName(project),
    description: projectDescription(project),
    path: `/projects/${project.slug}`,
    image: project.image,
    imageAlt: project.alt,
    type: "article",
  });
}

export default async function ProjectDetailsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const name = projectName(project);
  const { prev, next } = getAdjacent(project.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
            { "@type": "ListItem", position: 3, name },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name,
          description: projectDescription(project),
          url: absoluteUrl(`/projects/${project.slug}`),
          image: project.gallery.map((g) => `${site.url}${g.image}`),
          genre: project.category,
          dateCreated: project.year,
          locationCreated: { "@type": "Place", name: projectLocation(project) },
          creator: { "@id": `${site.url}/#organization` },
          keywords: project.services.join(", "),
        }}
      />

      <ProjectHero slides={project.gallery.slice(0, 3)} title={name} category={project.category} tagline={projectLocation(project)} />
      <ProjectStats project={project} />
      <ProjectOverview project={project} />
      <ProjectGallery images={project.gallery} title={name} />
      <ProjectStory project={project} />
      <ProjectFeatures project={project} />
      <ProjectPager prev={prev} next={next} />
      <CtaSection />
    </>
  );
}
