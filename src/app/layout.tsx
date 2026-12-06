import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import type { ReactNode } from "react";

// Global styles (order matters: vendor first, theme last)
import "@/styles/vendor/bootstrap.min.css";
import "@/styles/vendor/fontawesome.min.css";
import "@/styles/vendor/tabler-icons.min.css";
import "@phosphor-icons/web/regular/style.css";
import "swiper/css";
import "swiper/css/effect-fade";
import "@/styles/main.css";
import "@/styles/project-detail.css";
import "@/styles/responsive.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import PageEffects from "@/components/effects/PageEffects";
import Prefetcher from "@/components/effects/Prefetcher";
import JsonLd from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

// Self-hosted at build time by next/font: no render-blocking request to Google Fonts.
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "HF Architects | Architecture, Interior & Landscape Design in Kuwait",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "architects in Kuwait",
    "architectural design Kuwait",
    "interior design Kuwait",
    "landscape design",
    "HF Architects",
    "engineering permits Kuwait",
  ],
  alternates: { canonical: absoluteUrl("/") },
  icons: { icon: "/images/brand/favicon.png", apple: "/images/brand/favicon.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    title: site.name,
    description: site.description,
    images: [{ url: site.ogImage, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: [site.ogImage] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#212324",
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  description: site.description,
  logo: `${site.url}/images/brand/HF-logo.svg`,
  image: `${site.url}${site.ogImage}`,
  email: site.email,
  telephone: site.phone,
  foundingDate: "2008",
  areaServed: ["Kuwait", "GCC"],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.addressParts.street,
    addressLocality: site.addressParts.city,
    addressRegion: site.addressParts.area,
    addressCountry: site.addressParts.country,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>
        <JsonLd data={businessSchema} />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="page-wrapper">
          <Preloader />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </div>
        <PageEffects />
        <Prefetcher />
      </body>
    </html>
  );
}
