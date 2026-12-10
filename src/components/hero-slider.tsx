"use client";

import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { FocusEvent } from "react";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { heroSlides } from "@/data/project";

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
        aria-label="ESSAI Apartments exterior photographs"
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
                <Image
                  className="hero-image"
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="100vw"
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
                  <div className="hero-actions">
                    <a className="button button-light" href="#residences">
                      Explore residences <ArrowDownRight size={16} />
                    </a>
                    <a className="hero-text-link" href="#contact">
                      Enquire now <ArrowUpRight size={16} />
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
