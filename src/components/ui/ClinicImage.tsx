"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";

interface ClinicImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

const shimmerBlur =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWVmN2Y1Ii8+PC9zdmc+";

export function ClinicImage({
  src,
  alt,
  fill = false,
  width = 800,
  height = 600,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--bg-mint)] to-[#e3f1ee] p-6 text-center text-[var(--primary)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 shadow-xs">
          <Camera className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="max-w-xs text-xs font-medium text-[var(--heading)]/80">
          {alt}
        </p>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={shimmerBlur}
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={shimmerBlur}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
