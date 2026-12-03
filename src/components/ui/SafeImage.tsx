"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { resolveSafeImageUrl } from "@/lib/utils/format";

interface SafeImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  fallbackSrc?: string;
}

export function SafeImage({
  src,
  fallbackSrc = "/images/fallback-card.svg",
  alt,
  onError,
  ...props
}: SafeImageProps) {
  const safeInitial = resolveSafeImageUrl(src, fallbackSrc);
  const [currentSrc, setCurrentSrc] = useState(safeInitial);

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      unoptimized={currentSrc.endsWith(".svg") || props.unoptimized}
      onError={(event) => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
        onError?.(event);
      }}
    />
  );
}
