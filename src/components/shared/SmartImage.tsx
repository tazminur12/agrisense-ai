"use client";

import { useEffect, useMemo, useState } from "react";
import Image, { type ImageProps } from "next/image";
import {
  imageFallbackChain,
  type ImageKind,
  type OptimizeImageOptions,
} from "@/lib/images/cdn";
import { cn } from "@/lib/utils";

type SmartImageProps = Omit<ImageProps, "src" | "onError"> & {
  src: string | null | undefined;
  kind?: ImageKind;
  widthHint?: number;
  heightHint?: number;
  qualityHint?: number;
  preferCdn?: boolean;
  /** Extra fallbacks after optimized chain (before local placeholder) */
  fallbackSrcs?: string[];
};

function isSvg(src: string) {
  return src.endsWith(".svg") || src.includes("image/svg");
}

export function SmartImage({
  src,
  kind = "generic",
  widthHint,
  heightHint,
  qualityHint,
  preferCdn,
  fallbackSrcs,
  alt,
  className,
  unoptimized,
  ...rest
}: SmartImageProps) {
  const options: OptimizeImageOptions = {
    kind,
    width: widthHint,
    height: heightHint,
    quality: qualityHint,
    preferCdn,
  };

  const chain = useMemo(() => {
    const base = imageFallbackChain(src, options);
    if (!fallbackSrcs?.length) return base;
    const local = base[base.length - 1];
    const mid = fallbackSrcs.filter(Boolean);
    return Array.from(new Set([...base.slice(0, -1), ...mid, local]));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- options serialized via primitives
  }, [src, kind, widthHint, heightHint, qualityHint, preferCdn, fallbackSrcs]);

  const [index, setIndex] = useState(0);
  const current = chain[Math.min(index, chain.length - 1)] ?? chain[0];

  useEffect(() => {
    setIndex(0);
  }, [src, kind, widthHint, heightHint]);

  return (
    <Image
      {...rest}
      key={current}
      src={current}
      alt={alt}
      className={cn(className)}
      unoptimized={unoptimized ?? isSvg(current)}
      onError={() => {
        setIndex((i) => (i < chain.length - 1 ? i + 1 : i));
      }}
    />
  );
}
