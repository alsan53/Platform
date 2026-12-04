"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Radar,
  Star,
  Zap,
} from "lucide-react";
import type { Event } from "@/types/event";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCountdown } from "@/hooks/useCountdown";
import { useAppRouter } from "@/lib/router";
import { fadeUp, staggerContainer, viewportOnce, EASE } from "@/lib/motion";
import { formatDateRange, formatNumber, formatShortChip } from "@/lib/utils";

/* ---------- animated stat numbers ---------- */
function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatNumber(display)}
      {suffix}
    </span>
  );
}

/* ---------- live countdown cells ---------- */
function CountdownCell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-white/10 bg-slate-950/60 px-2 py-2.5">
      <span className="font-mono text-xl font-bold tabular-nums text-cyan-300 [text-shadow:0_0_14px_rgba(34,211,238,0.6)] sm:text-2xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
        {label}
      </span>
    </div>
  );
}

interface HeroProps {
  events: readonly Event[];
  featured: Event | undefined;
}

export function Hero({ events, featured }: HeroProps) {
  const { goCategories, openEventBySlug } = useAppRouter();
  const cities = new Set(events.map((e) => e.city)).size;
  const featuredCount = events.filter((event) => event.featured).length;
  const countdown = useCountdown(
    featured?.startDate ?? new Date().toISOString(),
  );

  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ------ Left column: manifesto ------ */}
          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={fadeUp}>
              <Badge
                variant="glass"
                className="gap-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em]"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-cyan-400" />
                </span>
                Signal live — {events.length} events detected
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Catch the signal
              <br />
              of the{" "}
              <span className="relative inline-block text-cyan-300 [text-shadow:0_0_32px_rgba(34,211,238,0.55)]">
                future
                <svg
                  aria-hidden
                  viewBox="0 0 160 10"
                  className="absolute -bottom-2 left-0 w-full text-cyan-400/70"
                  fill="none"
                >
                  <path
                    d="M2 7 Q 45 1 80 5 T 158 4"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              YUEVENT scans tech conferences, music festivals, business
              summits, and gaming arenas — from Jakarta to the world stage —
              and curates them all into one neon grid.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" onClick={goCategories}>
                <Radar className="size-5" />
                Start Exploring
              </Button>
              {featured && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => openEventBySlug(featured.slug)}
                >
                  <Star className="size-5 text-amber-300" />
                  Featured Event
                </Button>
              )}
            </motion.div>

            {/* Live stats */}
            <motion.dl
              variants={fadeUp}
              className="mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4"
            >
              {[
                { label: "Events curated", value: events.length, suffix: "" },
                { label: "Categories", value: 5, suffix: "" },
                { label: "Global cities", value: cities, suffix: "" },
                { label: "Featured events", value: featuredCount, suffix: "" },
              ].map((stat) => (
                <div key={stat.label} className="border-l border-white/10 pl-4">
                  <dt className="order-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* ------ Right column: featured spotlight ------ */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
              className="relative lg:col-span-5"
            >
              <div className="absolute -inset-3 rounded-3xl bg-linear-to-br from-cyan-500/25 via-transparent to-purple-600/25 blur-2xl" />
              <span aria-hidden className="absolute -left-5 -top-5 font-mono text-cyan-400/50">
                +
              </span>
              <span aria-hidden className="absolute -bottom-5 -right-5 font-mono text-purple-400/50">
                +
              </span>

              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 shadow-[0_24px_80px_rgba(2,6,23,0.9)] backdrop-blur-md"
              >
                <div className="relative h-44 overflow-hidden sm:h-48">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.imageUrl}
                    alt={featured.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <Badge className="absolute left-4 top-4 border-amber-300/50 bg-amber-400/15 text-amber-300 backdrop-blur-md">
                    <Star className="size-3 fill-amber-300" />
                    FEATURED EVENT
                  </Badge>
                  <Badge
                    variant="glass"
                    className="absolute right-4 top-4 font-mono"
                  >
                    {formatShortChip(featured.startDate)}
                  </Badge>
                </div>

                <div className="p-5 sm:p-6">
                  <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {featured.title}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="size-4 text-cyan-400" />
                      {formatDateRange(featured.startDate, featured.endDate)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-4 text-purple-400" />
                      {featured.city}, {featured.country}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                      <span className="size-1.5 animate-pulse rounded-full bg-cyan-400" />
                      {countdown.isPast
                        ? "Transmission has begun"
                        : "Until showtime"}
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      <CountdownCell value={countdown.days} label="Days" />
                      <CountdownCell value={countdown.hours} label="Hrs" />
                      <CountdownCell value={countdown.minutes} label="Min" />
                      <CountdownCell value={countdown.seconds} label="Sec" />
                    </div>
                  </div>

                  <Button
                    className="mt-5 w-full"
                    onClick={() => openEventBySlug(featured.slug)}
                  >
                    View Event Details
                    <ArrowUpRight className="size-4" />
                  </Button>
                </div>
              </motion.article>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- scrolling ticker ---------- */
export function EventTicker({ events }: { events: readonly Event[] }) {
  const { openEventBySlug } = useAppRouter();
  const items = events.slice(0, 10);
  if (items.length === 0) return null;

  const row = (ariaHidden: boolean) => (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {items.map((e) => (
        <span
          key={`${e.id}-${ariaHidden ? "b" : "a"}`}
          className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-slate-500"
        >
          {ariaHidden ? (
            <span className="whitespace-nowrap">
              {e.title}{" "}
              <span className="text-cyan-400">
                {`// ${formatShortChip(e.startDate)}`}
              </span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => openEventBySlug(e.slug)}
              className="whitespace-nowrap transition-colors hover:text-cyan-300"
              tabIndex={-1}
              aria-label={`Open ${e.title}`}
            >
              {e.title}{" "}
              <span className="text-cyan-400">
                {`// ${formatShortChip(e.startDate)}`}
              </span>
            </button>
          )}
          <Zap className="size-3 shrink-0 text-purple-400/70" />
        </span>
      ))}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="group mt-16 overflow-hidden border-y border-white/10 bg-slate-900/40 py-3 backdrop-blur-sm sm:mt-20"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </motion.div>
  );
}