import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import ContactSection from "@/components/sections/ContactSection";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with HF Architects. Visit our office in Qibla, Kuwait City, call +965 2224 8711 or send us a message about your project.",
  path: "/contact",
  image: "/images/contact/contacts.webp",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Contact Us" },
          ],
        }}
      />
      <ContactSection />
    </>
  );
}
