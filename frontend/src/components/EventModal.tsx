"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  CalendarDays,
  Clock3,
  ExternalLink,
  MapPin,
  Star,
  Ticket,
  X,
} from "lucide-react";
import type { Event } from "@/types/event";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCategoryMeta } from "@/lib/categories";
import {
  cn,
  formatDateRange,
  getInitials,
} from "@/lib/utils";
import { modalVariants, overlayVariants } from "@/lib/motion";

const AVATAR_GRADIENTS = [
  "from-cyan-400 to-blue-600",
  "from-purple-500 to-fuchsia-500",
  "from-emerald-400 to-cyan-500",
] as const;

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs font-bold text-cyan-400">
        {index}
      </span>
      <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      <span className="h-px flex-1 bg-linear-to-r from-white/15 to-transparent" />
    </div>
  );
}

interface EventModalProps {
  event: Event | null;
  open: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
}

/**
 * Event detail modal — Radix Dialog (focus trap + ESC) animated with
 * Framer Motion. Open state is driven by the #/events/{slug} SPA route.
 */
export function EventModal({
  event,
  open,
  isSaved,
  onClose,
  onToggleSave,
}: EventModalProps) {
  // Keep the last event mounted so content persists during the exit animation.
  const [cached, setCached] = useState<Event | null>(event);
  if (event && cached !== event) setCached(event);

  const display = event ?? cached;
  const meta = display ? getCategoryMeta(display.category) : null;
  const Icon = meta?.icon;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPortal forceMount>
        <AnimatePresence>
          {open && display && meta && (
            <>
              <DialogOverlay asChild forceMount>
                <motion.div
                  key="event-overlay"
                  variants={overlayVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                />
              </DialogOverlay>

              <DialogContent asChild forceMount>
                <motion.div
                  key="event-content"
                  variants={modalVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="fixed inset-0 z-50 m-auto flex h-fit max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-[0_0_90px_rgba(34,211,238,0.18),0_40px_120px_rgba(2,6,23,0.9)] outline-none backdrop-blur-2xl"
                >
                  <DialogClose asChild>
                    <button
                      type="button"
                      aria-label="Close event details"
                      className="absolute right-4 top-4 z-30 flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-slate-300 backdrop-blur-md transition-all hover:border-rose-400/60 hover:text-rose-300 hover:shadow-[0_0_18px_rgba(251,113,133,0.35)]"
                    >
                      <X className="size-4" />
                    </button>
                  </DialogClose>

                  <div className="modal-scroll flex-1 overflow-y-auto overscroll-contain">
                    {/* Large header image */}
                    <div className="relative h-56 shrink-0 sm:h-72">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={display.imageUrl}
                        alt={display.imageAlt}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/40 to-slate-950/20" />
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge className={cn("backdrop-blur-md", meta.badge)}>
                            {Icon && <Icon className="size-3" />}
                            {meta.label.toUpperCase()}
                          </Badge>
                          {display.featured && (
                            <Badge className="border-amber-300/50 bg-amber-400/15 text-amber-300 backdrop-blur-md">
                              <Star className="size-3 fill-amber-300" />
                              FEATURED
                            </Badge>
                          )}
                        </div>
                        <DialogTitle className="mt-3 text-2xl leading-tight sm:text-3xl">
                          {display.title}
                        </DialogTitle>
                        <DialogDescription className="mt-1.5 text-sm text-slate-300 sm:text-base">
                          {display.tagline}
                        </DialogDescription>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="space-y-8 p-5 sm:p-7">
                      {/* Quick facts */}
                      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {[
                          {
                            icon: CalendarDays,
                            label: "Date",
                            value: formatDateRange(
                              display.startDate,
                              display.endDate,
                            ),
                            accent: "text-cyan-400",
                          },
                          {
                            icon: Clock3,
                            label: "Time",
                            value: display.timeLabel,
                            accent: "text-purple-400",
                          },
                          {
                            icon: MapPin,
                            label: "Location",
                            value: `${display.city}, ${display.country}`,
                            accent: "text-fuchsia-400",
                          },
                          {
                            icon: Ticket,
                            label: "Tickets",
                            value: display.priceLabel || "Price not announced",
                            accent: "text-emerald-400",
                          },
                        ].map((info) => (
                          <div
                            key={info.label}
                            className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-md transition-colors hover:border-white/20"
                          >
                            <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                              <info.icon className={cn("size-3.5", info.accent)} />
                              {info.label}
                            </p>
                            <p className="mt-1.5 text-sm font-semibold text-white">
                              {info.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Full description */}
                      <section className="space-y-4">
                        <SectionHeading index="01" title="About the Event" />
                        {display.fullDescription.map((paragraph, i) => (
                          <p
                            key={i}
                            className="text-sm leading-relaxed text-slate-300/90 sm:text-[15px]"
                          >
                            {paragraph}
                          </p>
                        ))}
                        <p className="text-xs text-slate-500">
                          Full venue:{" "}
                          <span className="text-slate-300">{display.venue}</span>{" "}
                          · Hosted by{" "}
                          <span className="text-cyan-300">{display.organizer}</span>
                        </p>
                      </section>

                      {/* Speakers / lineup */}
                      <section className="space-y-4">
                        <SectionHeading
                          index="02"
                          title={
                            display.category === "music"
                              ? "Headline Lineup"
                              : "Speakers & Guests"
                          }
                        />
                        <div className="grid gap-3 sm:grid-cols-3">
                          {display.speakers.map((speaker, i) => (
                            <div
                              key={speaker.name}
                              className="group rounded-lg border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/5"
                            >
                              <span
                                className={cn(
                                  "flex size-11 items-center justify-center rounded-full bg-linear-to-br font-display text-sm font-bold text-slate-950 shadow-lg",
                                  AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length],
                                )}
                              >
                                {getInitials(speaker.name)}
                              </span>
                              <p className="mt-3 text-sm font-semibold text-white group-hover:text-cyan-300">
                                {speaker.name}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-400">
                                {speaker.role}
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* Schedule */}
                      <section className="space-y-5">
                        <SectionHeading index="03" title="Event Schedule" />
                        <ol className="relative ml-1.5 space-y-5 border-l border-white/10">
                          {display.schedule.map((item) => (
                            <li
                              key={item.time + item.title}
                              className="relative pl-6"
                            >
                              <span className="absolute -left-[5.5px] top-1 size-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
                              <p className="font-mono text-xs font-bold tabular-nums text-cyan-300">
                                {item.time}
                              </p>
                              <p className="mt-0.5 text-sm font-semibold text-white">
                                {item.title}
                              </p>
                              {item.description && (
                                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                                  {item.description}
                                </p>
                              )}
                            </li>
                          ))}
                        </ol>
                      </section>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {display.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="font-mono text-[10px]"
                          >
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sticky action footer */}
                  <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-slate-950/80 px-5 py-4 backdrop-blur-xl sm:px-7">
                    <div className="hidden min-w-0 sm:block">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        Ticket price
                      </p>
                      <p className="truncate font-display text-lg font-bold text-cyan-300 [text-shadow:0_0_16px_rgba(34,211,238,0.4)]">
                        {display.priceLabel || "Price not announced"}
                      </p>
                    </div>
                    <div className="flex flex-1 items-center justify-end gap-2.5 sm:flex-none">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => onToggleSave(display.id)}
                        aria-pressed={isSaved}
                        aria-label={isSaved ? "Remove from saved" : "Save event"}
                        className={cn(
                          "h-11 w-11 shrink-0",
                          isSaved &&
                            "border-cyan-400/70 bg-cyan-400/15 text-cyan-300",
                        )}
                      >
                        <Bookmark
                          className={cn("size-4", isSaved && "fill-cyan-300")}
                        />
                      </Button>
                      <Button asChild size="lg" className="h-11 flex-1 sm:flex-none">
                        <a
                          href={display.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visit Official Website
                          <ExternalLink className="size-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </DialogContent>
            </>
          )}
        </AnimatePresence>
      </DialogPortal>
    </Dialog>
  );
}