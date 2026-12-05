import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import AboutAccordion from "@/components/sections/AboutAccordion";
import TeamGallery from "@/components/sections/TeamGallery";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Established in Kuwait in 2008, HF Architects is a multidisciplinary design practice. Discover our story, philosophy, expertise and the team behind our work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" crumb="About Us" image="/images/projects/project-1.webp" />
      <AboutAccordion />
      <TeamGallery />
    </>
  );
}
