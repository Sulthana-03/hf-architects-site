import type { Metadata } from "next";
import { site } from "@/data/site";

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

type PageMeta = {
  title: string;
  description: string;
  /** Path of the page, e.g. "/projects/concert-hall" */
  path: string;
  /** Social-share image path (inside /public). Defaults to the site image. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

/** One place that builds title, canonical, Open Graph and Twitter tags for a page. */
export function pageMetadata({ title, description, path, image = site.ogImage, imageAlt, type = "website" }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: image, alt: imageAlt ?? title }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, title: `${title} | ${site.name}`, description, siteName: site.name, locale: site.locale, images },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image] },
  };
}
