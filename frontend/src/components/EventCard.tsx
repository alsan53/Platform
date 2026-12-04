"use client";

import { motion, type Variants } from "framer-motion";
import {
  Bookmark,
  CalendarDays,
  Eye,
  MapPin,
} from "lucide-react";
import type { Event } from "@/types/event";
import { Badge } from "@/components/ui/badge";
import { getCategoryMeta } from "@/lib/categories";
import {
  cn,
  formatDateRange,
  formatShortChip,
} from "@/lib/utils";
import { EASE } from "@/lib/motion";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE, delay: Math.min(i * 0.055, 0.45) },
  }),
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.2, ease: EASE } },
};

interface EventCardProps {
  event: Event;
  index: number;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (event: Event) => void;
}

/**
 * Glassmorphic event card. The whole surface opens the detail modal;
 * the bookmark button is a separate sibling (no nested interactive elements).
 */
export function EventCard({
  event,
  index,
  isSaved,
  onToggleSave,
  onSelect,
}: EventCardProps) {
  const meta = getCategoryMeta(event.category);
  const Icon = meta.icon;

  return (
    <motion.article
      layout
      variants={itemVariants}
      custom={index % 9}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-cyan-400/60 hover:shadow-[0_0_38px_rgba(34,211,238,0.22)]"
    >
      <motion.button
        type="button"
        whileTap={{ scale: 0.82 }}
        onClick={() => onToggleSave(event.id)}
        aria-pressed={isSaved}
        aria-label={
          isSaved
            ? `Remove ${event.title} from saved`
            : `Save ${event.title}`
        }
        className={cn(
          "absolute right-3 top-3 z-20 flex size-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300",
          isSaved
            ? "border-cyan-400/70 bg-cyan-400/20 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.45)]"
            : "border-white/15 bg-slate-950/60 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300",
        )}
      >
        <Bookmark className={cn("size-4", isSaved && "fill-cyan-300")} />
      </motion.button>

      <button
        type="button"
        onClick={() => onSelect(event)}
        aria-label={`Open ${event.title} details`}
        className="block w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400/70"
      >
        {/* Image header */}
        <div className="relative h-44 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={event.imageUrl}
            alt={event.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/95 via-slate-950/20 to-slate-950/10" />

          <Badge className={cn("absolute left-3 top-3 backdrop-blur-md", meta.badge)}>
            <Icon className="size-3" />
            {meta.label.toUpperCase()}
          </Badge>

          <Badge
            variant="glass"
            className="absolute bottom-3 left-3 font-mono text-[10px]"
          >
            <CalendarDays className="size-3 text-cyan-400" />
            {formatShortChip(event.startDate)}
          </Badge>

          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex items-center gap-2 rounded-full border border-cyan-400/50 bg-slate-950/70 px-4 py-2 text-xs font-semibold text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.4)] backdrop-blur-md">
              <Eye className="size-4" />
              See Details
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors duration-300 line-clamp-2 group-hover:text-cyan-300">
            {event.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400 line-clamp-2">
            {event.description}
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p className="flex items-center gap-2">
              <CalendarDays className="size-4 shrink-0 text-cyan-400/80" />
              <span className="truncate">
                {formatDateRange(event.startDate, event.endDate)}
                <span className="text-slate-500"> · {event.timeLabel}</span>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-purple-400/80" />
              <span className="truncate">
                {event.venue}, {event.city}
              </span>
            </p>
          </div>

          <div className="mt-4 border-t border-white/10 pt-3.5">
            <span className="font-mono text-sm font-bold text-cyan-300">
              {event.priceLabel || "Price not announced"}
            </span>
          </div>
        </div>
      </button>

      {/* Cyber corner brackets on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 size-4 border-l-2 border-t-2 border-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 size-4 border-b-2 border-r-2 border-purple-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </motion.article>
  );
}