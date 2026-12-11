"use client";

import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { FocusEvent } from "react";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { heroSlides, whatsappHref } from "@/data/project";
import ResponsiveImage from "@/components/responsive-image";

const viewingHref = whatsappHref(
  "Hello, I would like to request a viewing of ESSAI Apartments. Please share the available times.",
);

// Portrait photos can render wider than the viewport when covering the mobile hero.
const heroImageSizes = "(max-width: 620px) max(100vw, 638px), max(100vw, 75vh)";

export default function HeroSlider() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!swiper?.autoplay) return;
    if (reducedMotion) {
      swiper.autoplay.stop();
    } else if (swiper.autoplay.paused || !swiper.autoplay.running) {
      swiper.autoplay.start();
    }
  }, [reducedMotion, swiper]);

  const pauseForFocus = () => swiper?.autoplay?.stop();
  const resumeAfterFocus = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !reducedMotion) {
      swiper?.autoplay?.start();
    }
  };

  return (
    <div className="hero-slider-wrap">
      <Swiper
        modules={[A11y, Autoplay, EffectFade, Keyboard]}
        className="hero-swiper"
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={reducedMotion ? 0 : 850}
        loop
        keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={
          reducedMotion
            ? false
            : {
                delay: 6000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        onFocusCapture={pauseForFocus}
        onBlurCapture={resumeAfterFocus}
        aria-label="Illustrative views of ESSAI Apartments"
      >
        {heroSlides.map((slide, index) => {
          const Title = activeIndex === index ? "h1" : "h2";

          return (
            <SwiperSlide key={slide.src}>
              <div
                className="hero-slide"
                aria-hidden={activeIndex !== index}
                inert={activeIndex !== index}
              >
                <ResponsiveImage
                  className="hero-image"
                  src={slide.src}
                  responsiveSrcSet={slide.srcSet}
                  alt={slide.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes={heroImageSizes}
                  quality={88}
                />
                <div className="hero-image-overlay" aria-hidden="true" />
                <div className="hero-content">
                  <p className="hero-eyebrow">
                    <span className="hero-eyebrow-mark" />
                    {slide.eyebrow}
                  </p>
                  <Title className="hero-title">
                    {slide.title} <em>{slide.highlight}</em>
                  </Title>
                  <p className="hero-description">{slide.description}</p>
                  <p className="hero-image-note">Illustrative image. Details may vary.</p>
                  <div className="hero-actions">
                    <a
                      className="button button-light"
                      href={viewingHref}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Request an ESSAI Apartments viewing on WhatsApp (opens in a new tab)"
                    >
                      Book a viewing <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a className="hero-text-link" href="#residences">
                      Explore residences <ArrowDownRight size={16} />
                    </a>
                    <a className="hero-text-link" href="#contact">
                      Enquire now <ArrowUpRight size={16} />
                    </a>
                    <a className="hero-text-link" href="#experience">
                      Watch the film <Play size={14} fill="currentColor" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="hero-controls">
        <div className="hero-slide-count" aria-live="polite">
          <span>0{activeIndex + 1}</span>
          <span className="hero-count-line" />
          <span>0{heroSlides.length}</span>
        </div>
        <div className="hero-dots" role="group" aria-label="Choose a hero slide">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.src}
              className={`hero-dot${activeIndex === index ? " is-active" : ""}`}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => swiper?.slideToLoop(index)}
            />
          ))}
        </div>
        <div className="hero-arrows">
          <button
            className="hero-arrow"
            type="button"
            aria-label="Previous slide"
            onClick={() => swiper?.slidePrev()}
          >
            <ArrowLeft size={18} strokeWidth={1.4} />
          </button>
          <button
            className="hero-arrow"
            type="button"
            aria-label="Next slide"
            onClick={() => swiper?.slideNext()}
          >
            <ArrowRight size={18} strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </div>
  );
}
