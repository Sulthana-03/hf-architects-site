import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import ContactSection from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with HF Architects. Visit our office in Qibla, Kuwait City, call +965 2224 8711 or send us a message about your project.",
  path: "/contact",
  image: "/images/contacts.webp",
});

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact Us" />
      <ContactSection />
    </>
  );
}
