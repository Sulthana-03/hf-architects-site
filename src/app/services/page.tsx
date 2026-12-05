import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import JsonLd from "@/components/seo/JsonLd";
import PermitServices from "@/components/sections/PermitServices";
import ProcessList from "@/components/sections/ProcessList";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Commercial, residential, architectural, interior, graphic and landscape design, home styling and engineering permit services across Kuwait and the GCC.",
  path: "/services",
  image: "/images/services/service-commercial.webp",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${site.name} services`,
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/services/${s.slug}`),
            name: s.title,
          })),
        }}
      />
      <PageBanner title="Services" crumb="Our Services" image="/images/hero/banner-services.webp" />
      <ProcessList />
      <PermitServices />
    </>
  );
}
