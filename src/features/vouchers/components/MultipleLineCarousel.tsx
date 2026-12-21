"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { VoucherProgram, imageArray } from "@/types";

interface MultipleLineCarouselProps {
  program: VoucherProgram;
  isFirst?: boolean;
  nextSectionId?: string;
}

const getHoverImage = (image: imageArray) =>
  image.imageHover || image.imageHOver;

export function MultipleLineCarousel({
  program,
  isFirst = false,
  nextSectionId,
}: MultipleLineCarouselProps) {
  const [activePage, setActivePage] = useState(0);
  const images = program.imageUrlArray ?? [];
  const pages = Array.from({ length: Math.ceil(images.length / 4) }, (_, index) =>
    images.slice(index * 4, index * 4 + 4)
  );

  useEffect(() => {
    if (pages.length < 2) return;

    const configuredSeconds = Number(
      process.env.NEXT_PUBLIC_CAROUSEL_INTERVAL_SECONDS
    );
    const intervalSeconds =
      Number.isFinite(configuredSeconds) && configuredSeconds > 0
        ? configuredSeconds
        : 10;

    const intervalId = window.setInterval(() => {
      setActivePage((currentPage) => (currentPage + 1) % pages.length);
    }, intervalSeconds * 1000);

    return () => window.clearInterval(intervalId);
  }, [pages.length]);

  const goToPage = (index: number) => {
    if (!pages.length) return;
    setActivePage((index + pages.length) % pages.length);
  };

  return (
    <section
      id={program.slug}
      className="relative h-[100dvh] w-full snap-start overflow-hidden bg-[#f5f5f2]"
    >
      <header className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-black/15 px-4 text-center text-white sm:px-8">
        <div className="mx-auto w-full max-w-4xl">
          {program.badgeLabel && (
            <p className="mb-3 inline-flex rounded-full border border-white/35 bg-[#00509d]/50 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white/90 backdrop-blur-sm sm:text-xs">
              {program.badgeLabel}
            </p>
          )}
          {/* fdc500    e36414 */}
          <h2 className="text-5xl text-[#fdc500] font-black leading-[0.9] tracking-[-0.045em] [text-shadow:0_4px_28px_rgba(0,0,0,0.65)] sm:text-7xl lg:text-8xl">
            {program.title}
          </h2>
          <div className="mx-auto my-5 h-1 w-20 rounded-full bg-white/90 shadow-lg" />
          {program.subtitle && (
            <p className="mx-auto max-w-3xl text-sm font-medium leading-relaxed text-white/95 [text-shadow:0_2px_16px_rgba(0,0,0,0.85)] sm:text-lg">
              {program.subtitle}
            </p>
          )}
        </div>
      </header>

      <div className="absolute inset-0 overflow-hidden">
        {pages.length > 0 ? (
          <div
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activePage * 100}%)` }}
          >
            {pages.map((page, pageIndex) => (
              <div
                key={`${program.id}-page-${pageIndex}`}
                className="grid h-full w-full shrink-0 grid-cols-12 grid-rows-2 gap-0"
              >
                {page.map((image, imageIndex) => {
                  const position =
                    imageIndex === 0
                      ? "col-span-9 row-start-1"
                      : imageIndex === 1
                        ? "col-span-3 row-start-1"
                        : imageIndex === 2
                          ? "col-span-3 row-start-2"
                          : "col-span-9 row-start-2";

                  return (
                    <CarouselTile
                      key={image.id ?? `${pageIndex}-${imageIndex}`}
                      image={image}
                      className={position}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-black/50">
            No hay imágenes disponibles.
          </div>
        )}

        {pages.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToPage(activePage - 1)}
              aria-label="Página anterior"
              className="absolute left-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goToPage(activePage + 1)}
              aria-label="Página siguiente"
              className="absolute right-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {pages.length > 1 && (
        <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 justify-center gap-2">
          {pages.map((_, index) => (
            <button
              key={`page-dot-${index}`}
              type="button"
              onClick={() => goToPage(index)}
              aria-label={`Ir a la página ${index + 1}`}
              aria-current={activePage === index ? "page" : undefined}
              className={`h-2 rounded-full transition-all ${
                activePage === index ? "w-8 bg-white" : "w-2 bg-white/60"
              }`}
            />
          ))}
        </div>
      )}

      {isFirst && nextSectionId && (
        <a
          href={`#${nextSectionId}`}
          aria-label="Desplazar hacia abajo"
          className="sr-only"
        >
          Siguiente sección
        </a>
      )}
    </section>
  );
}

function CarouselTile({
  image,
  className,
}: {
  image: imageArray;
  className: string;
}) {
  const [hovered, setHovered] = useState(false);
  const hoverImage = getHoverImage(image);

  return (
    <div
      className={`${className} group relative min-h-0 overflow-hidden bg-black/10`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
    >
      <img
        src={image.imageUrl || ""}
        alt={image.name || ""}
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,filter] duration-300 ${
          hovered && hoverImage ? "opacity-0" : "opacity-100"
        } ${hovered ? "grayscale-0" : "grayscale"}`}
      />
      {hoverImage && (
        <img
          src={hoverImage}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover grayscale-0 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-10 text-white transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {image.name && <p className="text-sm font-semibold sm:text-base">{image.name}</p>}
        {image.description && (
          <p className="mt-1 line-clamp-2 text-xs text-white/90 sm:text-sm">
            {image.description}
          </p>
        )}
      </div>
    </div>
  );
}
