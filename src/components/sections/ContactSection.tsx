"use client";

import { useState, type FormEvent } from "react";
import { SubmitButton } from "@/components/ui/Button";
import Img from "@/components/ui/Img";
import { site } from "@/data/site";

type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

/** Front-end checks only; the server must validate again. */
function validate(data: FormData): Errors {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};
  if (get("name").length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get("email"))) errors.email = "Please enter a valid email address.";
  const digits = get("phone").replace(/\D/g, "");
  if (!/^[\d\s+()-]+$/.test(get("phone")) || digits.length < 7 || digits.length > 15)
    errors.phone = "Please enter a valid phone number (7–15 digits).";
  if (get("message").length < 10) errors.message = "Please write a short message (at least 10 characters).";
  return errors;
}

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSent(false);
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    // TODO (backend): send the validated values (name, email, phone, message) to an API route
    // or email service here. Until that exists, the form only confirms on screen.
    setSent(true);
    form.reset();
  };

  /** Clear a field's error as soon as the visitor edits it. */
  const clear = (field: keyof Errors) => () => setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  return (
    <section className="contact-form" id="customerSupport">
      <div className="contact-form__inner contact-form__inner--page pb-100">
        <div className="container">
          <div className="row gutter-40 align-items-end">
            <div className="col-12 col-lg-6">
              <div className="contact-form__content">
                <div className="contact-form__content-intro fade-up">
                  <h1 className="title-animation fw-5 title-md txt-light-fix">Have Any Questions? Simply Reach Us.</h1>
                  <p className="text-lg txt-light-fix">
                    Whether you have a question about a project, want to arrange a consultation or site visit, or need help
                    choosing the right design service, our team is ready to assist.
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
                    <Img src="/images/contact/kuwait-map.webp" alt="Map of Kuwait City showing the area of our head office" sizes="(max-width: 992px) 100vw, 20vw" />
                    <small className="location-map__credit">© OpenStreetMap contributors</small>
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
                <form onSubmit={onSubmit} className="mt-30" noValidate>
                  <div className="input-single">
                    <input type="text" name="name" id="userName" aria-label="Your name" placeholder="Your Name" autoComplete="name" required aria-invalid={errors.name ? "true" : undefined} aria-describedby={errors.name ? "userName-error" : undefined} onChange={clear("name")} />
                    {errors.name && (
                      <p className="field-error" id="userName-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="input-single">
                    <input type="email" name="email" id="userEmail" aria-label="Your email" placeholder="Your Email" autoComplete="email" required aria-invalid={errors.email ? "true" : undefined} aria-describedby={errors.email ? "userEmail-error" : undefined} onChange={clear("email")} />
                    {errors.email && (
                      <p className="field-error" id="userEmail-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="input-single">
                    <input type="tel" name="phone" id="userPhone" aria-label="Your phone number" placeholder="Your Phone" autoComplete="tel" required aria-invalid={errors.phone ? "true" : undefined} aria-describedby={errors.phone ? "userPhone-error" : undefined} onChange={clear("phone")} />
                    {errors.phone && (
                      <p className="field-error" id="userPhone-error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div className="input-single">
                    <textarea name="message" id="userMessage" aria-label="Your message" placeholder="Write Your Message" required aria-invalid={errors.message ? "true" : undefined} aria-describedby={errors.message ? "userMessage-error" : undefined} onChange={clear("message")}></textarea>
                    {errors.message && (
                      <p className="field-error" id="userMessage-error" role="alert">
                        {errors.message}
                      </p>
                    )}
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
          <Img src="/images/contact/contacts.webp" alt="" sizes="100vw" />
        </div>
        <hr className="divider" />
      </div>
    </section>
  );
}
