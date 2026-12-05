"use client";

import { useState } from "react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { ButtonLink } from "@/components/ui/Button";
import Img from "@/components/ui/Img";
import { heroSlides } from "@/data/home";

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  return (
    <section className="hero-three">
      <h1 className="visually-hidden">HF Architects — Architecture, Interior &amp; Landscape Design in Kuwait</h1>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="hero-three__content">
              <Swiper
                className="hero-three-slider"
                modules={[Autoplay, EffectFade, Navigation]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                loop
                speed={1000}
                slidesPerView={1}
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                onSwiper={setSwiper}
                onRealIndexChange={(s) => setActive(s.realIndex)}
              >
                {heroSlides.map((slide) => (
                  <SwiperSlide key={slide.title}>
                    <div className="hero-three__single">
                      <h2 className="title-lg elicyon txt-light-fix">{slide.title}</h2>
                      <p className="txt-light-fix mt-30">{slide.text}</p>
                      <div className="hero-three__cta">
                        <ButtonLink href="/about" variant="quinary">
                          Discover More
                        </ButtonLink>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="slider-navigation">
                <button type="button" aria-label="prev slide" title="prev slide" className="prev-hero" onClick={() => swiper?.slidePrev()}>
                  <i className="ph ph-arrow-left"></i>
                </button>
                <button type="button" aria-label="next slide" title="next slide" className="next-hero" onClick={() => swiper?.slideNext()}>
                  <i className="ph ph-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-three-pagination"></div>

      <div className="hero-three-bg">
        {heroSlides.map((slide, i) => (
          <Img
            key={slide.background}
            src={slide.background}
            alt=""
            className={i === active ? "active-bg" : undefined}
            priority={i === 0}
          />
        ))}
      </div>
    </section>
  );
}
