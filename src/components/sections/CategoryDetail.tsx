import ProjectGallery from "@/components/sections/ProjectGallery";
import { ButtonLink } from "@/components/ui/Button";
import type { CategoryContent } from "@/data/categories";
import type { GalleryImage } from "@/data/projects";

/** Lower half of the Commercial / Residential / Graphics pages: a sideways photo gallery of that category's projects and a closing call to action. */
export default function CategoryDetail({ content, gallery, title }: { content: CategoryContent; gallery: GalleryImage[]; title: string }) {
  return (
    <>
      <ProjectGallery images={gallery} title={title} />

      <section className="cat-close">
        <div className="pd-container cat-close__inner fade-up">
          <h2 className="pd-heading">Let&apos;s talk about your project</h2>
          <p className="pd-text">{content.closing}</p>
          <ButtonLink href="/contact">Start a conversation</ButtonLink>
        </div>
      </section>
    </>
  );
}
