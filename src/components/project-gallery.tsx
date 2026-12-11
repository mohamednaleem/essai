"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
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
  "Facilities",
];

export default function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const zoomRef = useRef(zoom);
  const pinchingRef = useRef(false);
  const mouseDragRef = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);
  const visibleImages =
    filter === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === filter);
  const lightboxImage =
    activeIndex === null ? null : galleryImages[activeIndex] ?? null;

  useEffect(() => {
    zoomRef.current = zoom;
    const swiper = swiperRef.current;
    if (swiper && !swiper.destroyed) {
      swiper.allowTouchMove = zoom === 1 && !pinchingRef.current;
      if (zoom > 1) swiper.keyboard.disable();
      else swiper.keyboard.enable();
    }
  }, [zoom, activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const frame = dialogRef.current?.querySelector<HTMLElement>(
      ".swiper-slide-active .lightbox-image-frame",
    );
    const content = frame?.querySelector<HTMLElement>(".lightbox-image-content");
    if (!frame || !content) return;

    let gesture: { distance: number; scale: number; anchorX: number; anchorY: number } | null = null;
    const midpoint = (touches: TouchList) => {
      const bounds = frame.getBoundingClientRect();
      return {
        x: (touches[0].clientX + touches[1].clientX) / 2 - bounds.left,
        y: (touches[0].clientY + touches[1].clientY) / 2 - bounds.top,
        distance: Math.hypot(
          touches[0].clientX - touches[1].clientX,
          touches[0].clientY - touches[1].clientY,
        ),
      };
    };
    const start = (event: TouchEvent) => {
      if (event.touches.length !== 2) return;
      const point = midpoint(event.touches);
      if (point.distance < 5) return;
      pinchingRef.current = true;
      const swiper = swiperRef.current;
      if (swiper && !swiper.destroyed) swiper.allowTouchMove = false;
      gesture = {
        distance: point.distance,
        scale: zoomRef.current,
        anchorX: (frame.scrollLeft + point.x) / zoomRef.current,
        anchorY: (frame.scrollTop + point.y) / zoomRef.current,
      };
      event.preventDefault();
      event.stopPropagation();
    };
    const move = (event: TouchEvent) => {
      if (!gesture || event.touches.length !== 2) return;
      event.preventDefault();
      event.stopPropagation();
      const point = midpoint(event.touches);
      const next = Math.min(2, Math.max(1, gesture.scale * point.distance / gesture.distance));
      // Size must update before calculating the scroll position under the fingers.
      content.style.width = `${next * 100}%`;
      content.style.height = `${next * 100}%`;
      frame.scrollLeft = gesture.anchorX * next - point.x;
      frame.scrollTop = gesture.anchorY * next - point.y;
      zoomRef.current = next;
      setZoom(next);
    };
    const end = (event: TouchEvent) => {
      if (event.touches.length < 2) gesture = null;
      if (event.touches.length !== 0 || !pinchingRef.current) return;
      pinchingRef.current = false;
      const swiper = swiperRef.current;
      if (swiper && !swiper.destroyed) swiper.allowTouchMove = zoomRef.current === 1;
    };

    frame.addEventListener("touchstart", start, { passive: false });
    frame.addEventListener("touchmove", move, { passive: false });
    frame.addEventListener("touchend", end);
    frame.addEventListener("touchcancel", end);
    return () => {
      frame.removeEventListener("touchstart", start);
      frame.removeEventListener("touchmove", move);
      frame.removeEventListener("touchend", end);
      frame.removeEventListener("touchcancel", end);
      pinchingRef.current = false;
    };
  }, [activeIndex]);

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
    setZoom(1);
    setActiveIndex(galleryImages.findIndex((image) => image.src === imageSrc));
  };

  const closeDialog = () => {
    setZoom(1);
    setActiveIndex(null);
  };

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
            Illustrative images may be digitally enhanced or staged. Furnishings
            and details may vary; please confirm with the developer.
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
          {visibleImages.length.toString().padStart(2, "0")} images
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
              aria-label={`Open illustrative image: ${image.title}`}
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
        aria-label="ESSAI Apartments image viewer"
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
          aria-label="Close image viewer"
          onClick={closeDialog}
        >
          <X size={22} />
        </button>
        {lightboxImage && activeIndex !== null && (
          <>
            <Swiper
              modules={[A11y, Keyboard]}
              className={`lightbox-swiper${zoom > 1 ? " is-zoomed" : ""}`}
              initialSlide={activeIndex}
              keyboard={{ enabled: true, onlyInViewport: true }}
              onSwiper={(instance) => {
                swiperRef.current = instance;
              }}
              onDestroy={() => {
                swiperRef.current = null;
              }}
              onSlideChange={(instance) => {
                setZoom(1);
                setActiveIndex(instance.realIndex);
              }}
              onTouchEnd={(instance) => {
                setActiveIndex(instance.realIndex);
              }}
              aria-label="Illustrative image viewer"
            >
              {galleryImages.map((image, index) => (
                <SwiperSlide key={image.src}>
                  <figure className="lightbox-figure">
                    <div
                      className={`lightbox-image-frame${index === activeIndex && zoom > 1 ? " is-zoomed" : ""}`}
                      tabIndex={index === activeIndex && zoom > 1 ? 0 : undefined}
                      role={index === activeIndex && zoom > 1 ? "region" : undefined}
                      aria-label={index === activeIndex && zoom > 1 ? "Zoomed image: use arrow keys to move around" : undefined}
                      onPointerDown={(event) => {
                        if (zoom === 1 || event.pointerType !== "mouse" || event.button !== 0) return;
                        event.preventDefault();
                        const frame = event.currentTarget;
                        mouseDragRef.current = {
                          id: event.pointerId,
                          x: event.clientX,
                          y: event.clientY,
                          left: frame.scrollLeft,
                          top: frame.scrollTop,
                        };
                        frame.setPointerCapture(event.pointerId);
                      }}
                      onPointerMove={(event) => {
                        const drag = mouseDragRef.current;
                        if (!drag || drag.id !== event.pointerId) return;
                        event.currentTarget.scrollLeft = drag.left - (event.clientX - drag.x);
                        event.currentTarget.scrollTop = drag.top - (event.clientY - drag.y);
                      }}
                      onPointerUp={(event) => {
                        if (mouseDragRef.current?.id !== event.pointerId) return;
                        mouseDragRef.current = null;
                        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                          event.currentTarget.releasePointerCapture(event.pointerId);
                        }
                      }}
                      onLostPointerCapture={() => {
                        mouseDragRef.current = null;
                      }}
                      onKeyDown={(event) => {
                        if (zoom === 1) return;
                        const offsets: Record<string, [number, number]> = {
                          ArrowLeft: [-80, 0],
                          ArrowRight: [80, 0],
                          ArrowUp: [0, -80],
                          ArrowDown: [0, 80],
                        };
                        const offset = offsets[event.key];
                        if (!offset) return;
                        event.preventDefault();
                        event.stopPropagation();
                        event.currentTarget.scrollBy({ left: offset[0], top: offset[1], behavior: "instant" });
                      }}
                    >
                      <div
                        className="lightbox-image-content"
                        style={{
                          width: `${index === activeIndex ? zoom * 100 : 100}%`,
                          height: `${index === activeIndex ? zoom * 100 : 100}%`,
                        }}
                      >
                        <ResponsiveImage
                          src={image.src}
                          responsiveSrcSet={image.srcSet}
                          alt={image.alt}
                          fill
                          sizes={index === activeIndex && zoom > 1 ? "200vw" : "100vw"}
                          quality={90}
                        />
                      </div>
                    </div>
                    <figcaption>
                      <span>{image.category} · Illustrative</span>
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
              <div className="lightbox-zoom-controls" role="group" aria-label="Image zoom">
                <button type="button" aria-label="Zoom out" aria-disabled={zoom === 1} onClick={() => setZoom((value) => Math.max(1, value - 0.5))}>
                  <ZoomOut size={18} />
                </button>
                <span aria-live="polite">{Math.round(zoom * 100)}%</span>
                <button type="button" aria-label="Zoom in" aria-disabled={zoom === 2} onClick={() => setZoom((value) => Math.min(2, value + 0.5))}>
                  <ZoomIn size={18} />
                </button>
                <button type="button" aria-label="Reset zoom" aria-disabled={zoom === 1} onClick={() => setZoom(1)}>
                  <RotateCcw size={17} />
                </button>
              </div>
              <div role="group" aria-label="Image navigation">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => swiperRef.current?.slidePrev()}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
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
