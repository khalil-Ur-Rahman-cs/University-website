"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CST_GALLERY } from "@/data/cst-department";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

const CST_HEADING = "Department gallery";
const CST_VIEW_ALL = {
  label: "View gallery",
  href: "/gallery/computer-software-technology",
};
const CST_IMAGES = CST_GALLERY.map((item) => ({
  src: item.image,
  alt: item.caption,
  caption: item.caption,
  location: "Computer & Software Technology",
}));
const TOTAL = CST_IMAGES.length;
const AUTOPLAY_DELAY = 3200;
const WHEEL_COOLDOWN = 550;
const DRAG_THRESHOLD = 60;
const ITEM_WIDTH = "w-[72%] sm:w-[46%] lg:w-[34%]";

function getSlideOffset(index: number, activeIndex: number) {
  let offset = index - activeIndex;
  if (offset > TOTAL / 2) offset -= TOTAL;
  if (offset < -TOTAL / 2) offset += TOTAL;
  return offset;
}

function getSlideStyle(offset: number): CSSProperties {
  if (Math.abs(offset) > 2) {
    return {
      transform: "translateX(0) rotateY(0deg) scale(0.5)",
      opacity: 0,
      zIndex: 0,
    };
  }

  if (offset === 0) {
    return {
      transform: "translateX(0) rotateY(0deg) scale(1)",
      opacity: 1,
      zIndex: 30,
    };
  }

  const magnitude = Math.abs(offset);
  const direction = Math.sign(offset);
  const distance = magnitude === 1 ? 54 : 72;
  const scale = magnitude === 1 ? 0.82 : 0.68;

  return {
    transform: `translateX(${direction * distance}%) rotateY(${
      direction * -55
    }deg) scale(${scale})`,
    opacity: magnitude === 1 ? 0.85 : 0.55,
    zIndex: magnitude === 1 ? 20 : 10,
  };
}

export const CstGallerySection = () => {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);
  const isOpen = lightboxIndex !== null;

  const goPrevious = useCallback(() => {
    setActiveIndex((current) => (current + TOTAL - 1) % TOTAL);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % TOTAL);
  }, []);

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActiveIndex(index);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const showPreviousImage = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? current : (current + TOTAL - 1) % TOTAL
    );
  }, []);

  const showNextImage = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? current : (current + 1) % TOTAL
    );
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isOpen) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % TOTAL);
    }, AUTOPLAY_DELAY);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isOpen]);

  useEffect(() => {
    const region = carouselRef.current;
    if (!region) return;

    let lastWheelTime = 0;

    const handleWheel = (event: WheelEvent) => {
      if (isOpen) return;

      const primaryDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      if (Math.abs(primaryDelta) < 10) return;

      event.preventDefault();
      const now = window.performance.now();
      if (now - lastWheelTime < WHEEL_COOLDOWN) return;
      lastWheelTime = now;

      if (primaryDelta > 0) goNext();
      else goPrevious();
    };

    region.addEventListener("wheel", handleWheel, { passive: false });
    return () => region.removeEventListener("wheel", handleWheel);
  }, [goNext, goPrevious, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPreviousImage();
      if (event.key === "ArrowRight") showNextImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusFrame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus()
    );

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.cancelAnimationFrame(focusFrame);
    };
  }, [isOpen, closeLightbox, showPreviousImage, showNextImage]);

  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta =
      (event.changedTouches[0]?.clientX ?? touchStartX.current) -
      touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goPrevious();
      else goNext();
    }
    touchStartX.current = null;
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    dragStartX.current = event.clientX;
    didDrag.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    if (Math.abs(event.clientX - dragStartX.current) > 8) {
      didDrag.current = true;
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < DRAG_THRESHOLD) return;
    if (delta > 0) goPrevious();
    else goNext();
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
  };

  const activeImage =
    lightboxIndex === null ? null : CST_IMAGES[lightboxIndex];
  const activeNumber = lightboxIndex === null ? 0 : lightboxIndex + 1;
  const slideTransition = prefersReducedMotion
    ? "none"
    : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease";

  return (
    <section
      id="gallery"
      className="section-pad scroll-mt-[160px] bg-white sm:scroll-mt-[176px] xl:scroll-mt-[224px]"
    >
      <div className="site-container">
        <SectionHeading
          align="center"
          title={t(language, CST_HEADING)}
          className="mb-2 lg:mb-4"
        />
      </div>

      <div
        ref={carouselRef}
        role="region"
        aria-roledescription={t(language, "carousel")}
        aria-label={t(language, CST_HEADING)}
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={handleBlur}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerCancel}
        className="relative mt-6 cursor-grab select-none focus-visible:outline-none active:cursor-grabbing sm:mt-8"
      >
        <div className="overflow-x-clip py-4 sm:py-6">
          <div
            className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-8"
            style={{ perspective: prefersReducedMotion ? undefined : 2000 }}
          >
            <div
              aria-hidden="true"
              className={`invisible mx-auto p-2 ${ITEM_WIDTH}`}
            >
              <div className="aspect-[3/2] w-full" />
            </div>

            {CST_IMAGES.map((image, index) => {
              const offset = getSlideOffset(index, activeIndex);
              const isVisible = Math.abs(offset) <= 2;

              return (
                <div
                  key={image.src}
                  aria-hidden={!isVisible}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ pointerEvents: isVisible ? "auto" : "none" }}
                >
                  <div
                    className={`${ITEM_WIDTH} p-2`}
                    style={{
                      ...getSlideStyle(offset),
                      transition: slideTransition,
                      willChange: "transform, opacity",
                    }}
                  >
                    <button
                      type="button"
                      tabIndex={isVisible ? 0 : -1}
                      onClick={(event) => {
                        if (didDrag.current) {
                          didDrag.current = false;
                          return;
                        }
                        if (offset === 0) {
                          openLightbox(index, event.currentTarget);
                        } else {
                          setActiveIndex(index);
                        }
                      }}
                      aria-label={`${t(language, "Open image")}: ${t(
                        language,
                        image.caption
                      )}`}
                      className={`group block w-full bg-white shadow-[0_22px_50px_-22px_rgba(9,25,15,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 ${
                        offset === 0 ? "cursor-zoom-in" : "cursor-pointer"
                      }`}
                    >
                      <span className="relative block aspect-[3/2] w-full overflow-hidden">
                        <Image
                          src={image.src}
                          alt={t(language, image.alt)}
                          fill
                          draggable={false}
                          sizes="(max-width: 639px) 72vw, (max-width: 1023px) 46vw, 34vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={goPrevious}
          aria-label={t(language, "Previous image")}
          className="absolute left-1 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-green/75 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 sm:left-4 lg:left-8"
        >
          <ChevronLeft size={38} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label={t(language, "Next image")}
          className="absolute right-1 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-green/75 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 sm:right-4 lg:right-8"
        >
          <ChevronRight size={38} strokeWidth={1.5} />
        </button>
      </div>

      <div className="site-container mt-10 flex justify-center lg:mt-14">
        <Link
          href={CST_VIEW_ALL.href}
          className="btn-anim inline-flex items-center justify-center bg-brand px-10 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2"
        >
          {t(language, CST_VIEW_ALL.label)}
        </Link>
      </div>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(language, CST_HEADING)}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label={t(language, "Close gallery")}
              onClick={closeLightbox}
              className="absolute inset-0 cursor-zoom-out bg-[#04100a]/95 backdrop-blur-sm"
            />
            <div className="relative z-10 flex w-full max-w-5xl flex-col">
              <div className="mb-3 flex items-center justify-between gap-4 text-white/80">
                <p className="text-xs font-semibold uppercase tracking-[0.22em]">
                  {t(language, CST_HEADING)}
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-xs tabular-nums">
                    {activeNumber} / {TOTAL}
                  </span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeLightbox}
                    aria-label={t(language, "Close gallery")}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="relative h-[min(70vh,640px)] w-full overflow-hidden rounded-[20px] border border-white/10 bg-black/40">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeImage.src}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 1.01 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeImage.src}
                      alt={t(language, activeImage.alt)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 80vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showPreviousImage}
                  aria-label={t(language, "Previous image")}
                  className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur transition-colors hover:bg-white hover:text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={showNextImage}
                  aria-label={t(language, "Next image")}
                  className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur transition-colors hover:bg-white hover:text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-1 text-white">
                <p className="text-base font-semibold">
                  {t(language, activeImage.caption)}
                </p>
                <p className="text-sm text-white/65">
                  {t(language, activeImage.location)}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};
