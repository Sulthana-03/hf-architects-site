import Link from "next/link";
import { footerSocial, site } from "@/data/site";
import BackToTop from "./BackToTop";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-three">
      <div className="container-lg">
        <div className="row gutter-40 addrow">
          <div className="col-12 col-md-6 col-xl-3">
            <div className="footer-three__single footer-three__intro fade-up">
              <div className="footer__logo lh-0">
                <Link href="/" aria-label="HF Architects home">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/brand/HF-logo-white.svg" alt="HF Architects" className="logo-ch" />
                </Link>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <div className="footer-three__single fade-up" data-delay="200">
              <ul className="footer-three__address">
                <li>
                  <a href={`mailto:${site.email}`} className="text-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/icons/mail.svg" alt="" /> {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <div className="footer-three__single fade-up" data-delay="200">
              <ul className="footer-three__address">
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/icons/phone.svg" alt="" /> {site.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <div className="footer-three__single fade-up" data-delay="200">
              <ul className="footer-three__address">
                <li>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xl"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/icons/location.svg" alt="" /> {site.address}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-three-bottom template-bg2 mt-30">
        <div className="container-lg">
          <div className="row align-items-center gutter-24">
            <div className="col-12 col-xl-4">
              <div className="footer-three-bottom__innner">
                <div className="social-icons">
                  {footerSocial.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={`share us on ${s.label}`} title={s.label}>
                      <i className={`fa-brands ${s.icon}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-4">
              <div className="footer-three-bottom__innner text-center">
                <p className="fw-5 mt-0">
                  &copy; {year} <Link href="/">{site.name}</Link> All Rights Reserved.
                </p>
              </div>
            </div>
            <div className="col-12 col-xl-4">
              <div className="footer-three-bottom__inner footer-three-bottom__inner-cn">
                <p className="text-lg fw-5">
                  <BackToTop />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
