"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { headerSocial, mobileSocial, navLinks } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  // Sticky header after 50px of scroll.
  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the off-canvas menu when the viewport is resized or Escape is pressed.
  useEffect(() => {
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("resize", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Stop the page scrolling behind the open menu.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header className={`header header-three${sticky ? " sticky-header" : ""}`}>
        <div className="container-lg">
          <div className="row">
            <div className="col-12">
              <div className="main-header__menu-box">
                <nav className="navbar p-0">
                  <div className="navbar-logo">
                    <Link href="/" aria-label="HF Architects home">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/images/HF-logo-white.svg" alt="HF Architects" />
                    </Link>
                  </div>
                  <div className="navbar__menu-wrapper">
                    <div className="navbar__menu d-none d-xl-block">
                      <ul className="navbar__list">
                        {navLinks.map((link) => (
                          <li
                            key={link.href}
                            className={`navbar__item nav-fade${isActive(pathname, link.href) ? " active" : ""}`}
                          >
                            <Link href={link.href}>{link.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="navbar__options">
                      <div className="header-social">
                        {headerSocial.map((s) => (
                          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={`share us on ${s.label}`} title={s.label}>
                            <i className={`ti ${s.icon}`}></i>
                          </a>
                        ))}
                      </div>
                      <button
                        type="button"
                        className={`open-offcanvas-nav d-flex d-xl-none${menuOpen ? " open-offcanvas-nav-active" : ""}`}
                        aria-label="toggle mobile menu"
                        aria-expanded={menuOpen}
                        title="open offcanvas menu"
                        onClick={() => setMenuOpen((v) => !v)}
                      >
                        <span className="icon-bar top-bar"></span>
                        <span className="icon-bar middle-bar"></span>
                        <span className="icon-bar bottom-bar"></span>
                      </button>
                    </div>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* mobile / tablet off-canvas menu */}
      <div className={`mobile-menu d-block d-xxl-none${menuOpen ? " show-menu" : ""}`} data-lenis-prevent>
        <nav className={`mobile-menu__wrapper${menuOpen ? "" : " nav-fade-active"}`}>
          <div className="mobile-menu__header nav-fade">
            <div className="logo">
              <Link href="/" aria-label="home page" title="logo" onClick={close}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/HF-logo.svg" alt="HF Architects" className="logo-ch" />
              </Link>
            </div>
            <button type="button" aria-label="close mobile menu" className="close-mobile-menu" onClick={close}>
              <i className="ti ti-x"></i>
            </button>
          </div>
          <div className="mobile-menu__list">
            <ul className="navbar__list">
              {navLinks.map((link, i) => (
                <li
                  key={link.href}
                  className={`navbar__item nav-fade${isActive(pathname, link.href) ? " active" : ""}`}
                  style={{ animationDelay: `${0.28 * i}s` }}
                >
                  <Link href={link.href} onClick={close}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mobile-menu__cta d-block d-md-none nav-fade" onClick={close}>
            <ButtonLink href="/contact">Contact Us</ButtonLink>
          </div>
          <div className="mobile-menu__social social nav-fade">
            <ul className="social">
              {mobileSocial.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={`share us on ${s.label}`} title={s.label} className="hover-line-bottom-gray">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <div className={`mobile-menu__backdrop${menuOpen ? " mobile-menu__backdrop-active" : ""}`} onClick={close} />
    </>
  );
}
