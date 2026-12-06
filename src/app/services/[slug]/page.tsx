import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/layout/PageBanner";
import CategoryDetail from "@/components/sections/CategoryDetail";
import WorkProcess from "@/components/sections/WorkProcess";
import { ButtonLink } from "@/components/ui/Button";
import JsonLd from "@/components/seo/JsonLd";
import Img from "@/components/ui/Img";
import { categories } from "@/data/categories";
import { projects, type ProjectCategory } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

/** Which project category each rich service page showcases in its gallery. */
const galleryCategory: Record<string, ProjectCategory> = {
  "commercial-design": "Commercial",
  "residential-design": "Residential",
  "graphic-design": "Graphics",
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.summary.length > 158 ? `${service.summary.slice(0, 155).trimEnd()}…` : service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: service.title,
  });
}

export default async function ServiceDetailsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const category = categories[service.slug];
  const galleryImages = projects
    .filter((p) => p.category === galleryCategory[service.slug])
    .flatMap((p) => p.gallery)
    .filter((img, i, all) => all.findIndex((x) => x.image === img.image) === i);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.details ?? service.summary,
          url: absoluteUrl(`/services/${service.slug}`),
          image: `${site.url}${service.image}`,
          areaServed: ["Kuwait", "GCC"],
          provider: { "@id": `${site.url}/#organization` },
        }}
      />
      <PageBanner
        title={service.title}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        image={category?.banner}
      />

      <section className={`service-details pt-100 template-bg scale-wrapper ${category ? "pb-100 service-details--cat" : "pb-140"}`}>
        <div className="container">
          <div className="row align-items-center gutter-40">
            <div className="col-12 col-md-7 col-xl-8">
              <div className="thumbs-group">
                <div className="thumb-lg scale-up">
                  <Img src={service.image} alt={service.title} className="flip-img" sizes="(max-width: 768px) 100vw, 60vw" priority />
                </div>
              </div>
            </div>
            <div className="col-12 col-md-5 col-xl-4">
              <div className="service-details__content">
                <p className="fw-5 dot-left">{service.title}</p>
                <p className="txt-light mt-40">{service.details ?? service.summary}</p>
                <div className="mt-60">
                  <ButtonLink href="/contact">Get Our Service</ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!category && (
          <>
            <div className="service-details__poster pt-100 pb-100">
              <Img src="/images/hero/bg-one.webp" alt="" className="flip-img" />
            </div>

            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="work-process__intro mb-40">
                    <h2 className="title-animation fw-5 title-lg-sm">Work Process</h2>
                  </div>
                  <WorkProcess />
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {category && <CategoryDetail content={category} gallery={galleryImages} title={service.title} />}
    </>
  );
}
