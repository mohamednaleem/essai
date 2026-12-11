"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { galleryImages, type GalleryCategory } from "@/data/project";
import Reveal from "@/components/reveal";
import ResponsiveImage from "@/components/responsive-image";

const categories: ("All" | GalleryCategory)[] = [
  "All",
  "Architecture",
  "Interiors",
  "Bathroom",
];

export default function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const visibleImages =
    filter === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === filter);
  const lightboxImage =
    activeIndex === null ? null : galleryImages[activeIndex] ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveIndex(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeIndex]);

  const openImage = (imageSrc: string) => {
    setActiveIndex(galleryImages.findIndex((image) => image.src === imageSrc));
  };

  const closeDialog = () => setActiveIndex(null);

  return (
    <section id="gallery" className="gallery-section section-pad">
      <div className="gallery-heading">
        <div className="section-index">
          <span>06</span>
          <span className="section-index-line" />
          <span>Project gallery</span>
        </div>
        <div className="gallery-heading-row">
          <Reveal>
            <h2 className="display-heading">
              A closer
              <br />
              <em>look.</em>
            </h2>
          </Reveal>
          <p>
            A selection of original ESSAI Apartments photographs. Room views
            are shown as supplied; specific layouts are not identified.
          </p>
        </div>
      </div>

      <div className="gallery-toolbar">
        <div className="gallery-filters" role="group" aria-label="Filter gallery">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`gallery-filter${filter === category ? " is-selected" : ""}`}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="gallery-count">
          {visibleImages.length.toString().padStart(2, "0")} photographs
        </span>
      </div>

      <div className="gallery-grid">
        {visibleImages.map((image, index) => (
          <Reveal
            key={image.src}
            className={`gallery-card${index === 0 ? " gallery-card-featured" : ""}`}
            delay={index % 3 === 1 ? 0.06 : 0}
          >
            <button
              type="button"
              className="gallery-image-button"
              onClick={() => openImage(image.src)}
              aria-label={`Open photograph: ${image.title}`}
            >
              <ResponsiveImage
                src={image.src}
                responsiveSrcSet={image.srcSet}
                alt={image.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 720px) 100vw, 58vw"
                    : "(max-width: 720px) 100vw, 34vw"
                }
                quality={82}
              />
              <span className="gallery-open">
                <ArrowUpRight size={18} />
              </span>
            </button>
            <div className="gallery-caption">
              <span>{image.category}</span>
              <h3>{image.title}</h3>
            </div>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label="ESSAI Apartments photo viewer"
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={closeDialog}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
      >
        <button
          className="lightbox-close"
          type="button"
          aria-label="Close photo viewer"
          onClick={closeDialog}
        >
          <X size={22} />
        </button>
        {lightboxImage && activeIndex !== null && (
          <>
            <Swiper
              modules={[A11y, Keyboard]}
              className="lightbox-swiper"
              initialSlide={activeIndex}
              keyboard={{ enabled: true, onlyInViewport: true }}
              onSwiper={(instance) => {
                swiperRef.current = instance;
              }}
              onSlideChange={(instance) =>
                setActiveIndex(instance.realIndex)
              }
              onTouchEnd={(instance) => {
                setActiveIndex(instance.realIndex);
              }}
              aria-label="Photograph viewer"
            >
              {galleryImages.map((image) => (
                <SwiperSlide key={image.src}>
                  <figure className="lightbox-figure">
                    <div className="lightbox-image-frame">
                      <ResponsiveImage
                        src={image.src}
                        responsiveSrcSet={image.srcSet}
                        alt={image.alt}
                        fill
                        sizes="100vw"
                        quality={90}
                      />
                    </div>
                    <figcaption>
                      <span>{image.category}</span>
                      <strong>{image.title}</strong>
                    </figcaption>
                  </figure>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="lightbox-controls">
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
              <div>
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() => swiperRef.current?.slidePrev()}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() => swiperRef.current?.slideNext()}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
