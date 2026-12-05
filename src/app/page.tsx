import type { Metadata } from "next";
import AboutIntro from "@/components/sections/AboutIntro";
import HeroSlider from "@/components/sections/HeroSlider";
import ServiceTiles from "@/components/sections/ServiceTiles";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HF Architects | Architecture, Interior & Landscape Design in Kuwait",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutIntro />
      <ServiceTiles />
    </>
  );
}
