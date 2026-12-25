"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { category } from "@/lib/CategoriesType";

interface CategoriesCarouselProps {
  categories: category[];
}

export default function CategoriesCarousel({
  categories,
}: CategoriesCarouselProps) {
  const activeCategories = categories?.filter((c) => c.active !== false) ?? [];

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    queueMicrotask(onSelect);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (activeCategories.length === 0) {
    return null;
  }

  return (
    <div className="relative mt-6">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-4 flex">
          {activeCategories.map((cat) => (
            <div
              key={cat._id}
              className="min-w-0 flex-[0_0_46%] pl-4 sm:flex-[0_0_33.333%] md:flex-[0_0_25%] lg:flex-[0_0_16.666%]"
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="group block"
              >
                <div className="flex h-36 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 transition group-hover:border-[#9adce1] dark:border-gray-700 dark:bg-[#0b1825]">
                  <Image
                    src={cat.image || "/logo.png"}
                    alt={cat.name}
                    width={120}
                    height={120}
                    sizes="(max-width: 640px) 46vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                    className={`h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105 ${
                      !cat.image ? "opacity-75" : ""
                    }`}
                  />
                </div>

                <p className="mt-3 text-center text-xs font-medium capitalize text-gray-700 dark:text-gray-300">
                  {cat.name}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {canScrollPrev && (
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous categories"
          className="absolute -left-3 top-[72px] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-md transition hover:border-[#9adce1] hover:text-[#111827] dark:border-gray-700 dark:bg-[#0b1825]/95 dark:text-gray-200"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {canScrollNext && (
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next categories"
          className="absolute -right-3 top-[72px] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-md transition hover:border-[#9adce1] hover:text-[#111827] dark:border-gray-700 dark:bg-[#0b1825]/95 dark:text-gray-200"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
