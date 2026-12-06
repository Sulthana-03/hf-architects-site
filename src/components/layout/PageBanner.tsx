import JsonLd from "@/components/seo/JsonLd";
import Img from "@/components/ui/Img";
import { absoluteUrl } from "@/lib/seo";

export type Crumb = { label: string; href?: string };

/**
 * Dark title banner used at the top of every inner page.
 * Renders the page's only <h1>. The breadcrumb is not shown, but its BreadcrumbList is kept in the page data for search engines.
 * `crumb` (a string) is shorthand for a single trailing crumb after "Home".
 */
export default function PageBanner({
  title,
  crumb,
  crumbs,
  image: imageProp,
}: {
  title: string;
  crumb?: string;
  crumbs?: Crumb[];
  image?: string;
}) {
  const image = imageProp ?? "/images/hero/bg-three.webp";
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...(crumbs ?? [{ label: crumb ?? title }])];

  return (
    <section className="service-banner pb-140">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: absoluteUrl(c.href) } : {}),
          })),
        }}
      />
      <div className="container">
        <div className="row align-items-center gutter-24">
          <div className="col-12">
            <div className="service-banner__intro text-center">
              <h1 className="title-animation fw-5 text-white neutral-top">{title}</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="service-banner-bg">
        <Img src={image} alt="" className="flip-img" priority />
      </div>
    </section>
  );
}
