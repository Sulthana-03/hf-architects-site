import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageBanner title="Page Not Found" crumb="404" />
      <section className="pt-100 pb-140 text-center">
        <div className="container">
          <p className="text-xl mb-30">The page you are looking for doesn&apos;t exist or has moved.</p>
          <ButtonLink href="/">Back to Home</ButtonLink>
        </div>
      </section>
    </>
  );
}
