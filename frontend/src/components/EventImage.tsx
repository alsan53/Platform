"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

interface EventImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function EventImage({
  src,
  alt,
  className,
  loading = "eager",
}: EventImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src.trim() || failedSrc === src) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          className,
          "relative flex items-center justify-center overflow-hidden bg-linear-to-br from-cyan-950 via-slate-900 to-purple-950",
        )}
      >
        <CalendarDays className="size-10 text-cyan-300/50" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
