"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/shared/SmartImage";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-krishi-mist bg-krishi-mist/20 dark:border-krishi-dark-border">
        <SmartImage
          src={current}
          kind="product"
          widthHint={1000}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
        {images.length > 1 && (
          <>
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full shadow"
              onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
              aria-label={t("marketplace.prevImage")}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full shadow"
              onClick={() => setIndex((i) => (i + 1) % images.length)}
              aria-label={t("marketplace.nextImage")}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                i === index
                  ? "border-krishi-leaf"
                  : "border-transparent opacity-70 hover:opacity-100"
              )}
              aria-label={`${t("marketplace.viewImage")} ${i + 1}`}
            >
              <SmartImage
                src={src}
                kind="thumb"
                widthHint={128}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
