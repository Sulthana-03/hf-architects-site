"use client";

import { useState, type FormEvent } from "react";
import { SubmitButton } from "@/components/ui/Button";
import Img from "@/components/ui/Img";
import { site } from "@/data/site";

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  // No backend yet: hook this up to an API route / email service.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section className="contact-form" id="customerSupport">
      <div className="contact-form__inner contact-form__inner--page pb-100">
        <div className="container">
          <div className="row gutter-40 align-items-end">
            <div className="col-12 col-lg-6">
              <div className="contact-form__content">
                <div className="contact-form__content-intro fade-up">
                  <h1 className="title-animation fw-5 title-md txt-light-fix">Have Any Questions? Simply Reach Us.</h1>
                  <p className="text-lg txt-light-fix title-animation">
                    Whether you have questions, want to schedule a tour, or need assistance with a listing, our team is
                    ready to assist
                  </p>
                </div>

                <div className="contact-banner__address-list">
                  <ul className="mt-30">
                    <li>
                      <a href={`tel:${site.phone.replace(/\s/g, "")}`}>
                        <i className="ph ph-phone-outgoing"></i> {site.phone}
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${site.email}`}>
                        <i className="ph ph-envelope-simple"></i> {site.email}
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="office-location fade-up" data-delay="100">
                  <div className="location-map">
                    <Img src="/images/map1.webp" alt="Map of our head office" sizes="(max-width: 992px) 100vw, 20vw" />
                  </div>
                  <div className="location-content">
                    <p className="text-xxl fw-5 template-color">Our Head Office:</p>
                    <p className="mt-16">
                      <a href={mapUrl} target="_blank" rel="noreferrer">
                        {site.address}
                      </a>
                    </p>
                    <div className="cta mt-16">
                      <a href={mapUrl} target="_blank" rel="noreferrer">
                        <span>View In Map</span>
                        <i className="ph ph-arrow-up-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="contact-form__main fade-up" data-delay="200">
                <p className="text-xxl fw-5 text-white neutral-top">Got a Project in Mind?</p>
                <form onSubmit={onSubmit} className="mt-30">
                  <div className="input-single">
                    <input type="text" name="name" id="userName" aria-label="Your name" placeholder="Your Name" autoComplete="name" required />
                  </div>
                  <div className="input-single">
                    <input type="email" name="email" id="userEmail" aria-label="Your email" placeholder="Your Email" autoComplete="email" required />
                  </div>
                  <div className="input-single">
                    <input type="tel" name="phone" id="userPhone" aria-label="Your phone number" placeholder="Your Phone" autoComplete="tel" required />
                  </div>
                  <div className="input-single">
                    <textarea name="message" id="userMessage" aria-label="Your message" placeholder="Write Your Message" required></textarea>
                  </div>
                  <div className="mt-20">
                    <SubmitButton title="submit message" aria-label="submit message">
                      Send Message
                    </SubmitButton>
                  </div>
                  {sent && (
                    <p className="text-white mt-20" role="status">
                      Thank you — your message has been received.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-form-bg">
          <Img src="/images/contacts.webp" alt="" sizes="100vw" />
        </div>
        <hr className="divider" />
      </div>
    </section>
  );
}
