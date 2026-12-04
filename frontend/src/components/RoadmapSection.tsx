"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, type Variants } from "framer-motion";
import {
  Check,
  Hourglass,
  Radio,
  Rocket,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { EASE, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

type MilestoneStatus = "shipped" | "current" | "planned";

interface Milestone {
  readonly period: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly status: MilestoneStatus;
  readonly icon: LucideIcon;
}

const MILESTONES: readonly Milestone[] = [
  {
    period: "Q1 2024",
    title: "Genesis Protocol",
    description:
      "YUEVENT ships as a weekend prototype: a neon radar scanning Jakarta's tech meetups, built on one belief — great events shouldn't be hard to find.",
    highlights: ["MVP launched", "Jakarta-first listings", "5 core categories"],
    status: "shipped",
    icon: Rocket,
  },
  {
    period: "Q4 2024",
    title: "Live Catalog Engine",
    description:
      "The catalog moves into PostgreSQL behind a typed API layer, with graceful offline fallback — every event now carries a shareable, permanent link.",
    highlights: ["PostgreSQL + Drizzle ORM", "Typed API", "Deep links"],
    status: "shipped",
    icon: Check,
  },
  {
    period: "Q2 2025",
    title: "Global Coverage",
    description:
      "Scanners extend beyond borders: festivals in Belgium, conferences in California, arenas in Cologne and Chiba — 120+ cities now broadcast into the grid.",
    highlights: ["120+ cities", "6 continents", "Official-source ticketing links"],
    status: "shipped",
    icon: Target,
  },
  {
    period: "Q3 2026",
    title: "AI Scout & Personal Signals",
    description:
      "A ranking model learns what excites you, auto-translates listings, and pushes personalized event signals — the grid starts working back.",
    highlights: ["ML relevance ranking", "Auto translation", "Smart alerts"],
    status: "current",
    icon: Radio,
  },
  {
    period: "Q1 2027",
    title: "YUEVENT OS",
    description:
      "A full companion layer: ticket wallet, AR venue wayfinding, group planning rooms, and an open protocol for organizers to stream their own feeds.",
    highlights: ["Ticket wallet", "AR wayfinding", "Organizer protocol"],
    status: "planned",
    icon: Hourglass,
  },
];

const STATUS_META: Record<
  MilestoneStatus,
  { label: string; chip: string; node: string; glow: string }
> = {
  shipped: {
    label: "Shipped",
    chip: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    node: "border-emerald-400/60 bg-emerald-400/15 text-emerald-300",
    glow: "shadow-[0_0_16px_rgba(52,211,153,0.35)]",
  },
  current: {
    label: "Now · In Progress",
    chip: "border-cyan-400/60 bg-cyan-400/15 text-cyan-300",
    node: "border-cyan-400 bg-slate-950 text-cyan-300",
    glow: "shadow-[0_0_22px_rgba(34,211,238,0.6)]",
  },
  planned: {
    label: "Planned",
    chip: "border-white/15 bg-white/5 text-slate-400",
    node: "border-white/20 bg-slate-950 text-slate-500",
    glow: "",
  },
};

const nodeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

/**
 * Roadmap / Milestones — linimasa vertikal futuristik dengan spine progress
 * yang tumbuh mengikuti scroll (useScroll + spring), kartu bergantian kiri-kanan.
 */
export function RoadmapSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 72%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="roadmap" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.3em] text-purple-400"
          >
            {"// MISSION_ROADMAP"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
          >
            Charting the next{" "}
            <span className="text-purple-400 [text-shadow:0_0_28px_rgba(192,132,252,0.5)]">
              frequency
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-base leading-relaxed text-slate-400"
          >
            From a weekend prototype to a global event operating system —
            here&apos;s how the grid evolved, and where it&apos;s heading next.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div ref={sectionRef} className="relative mx-auto mt-16 max-w-5xl">
          {/* Spine base */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          {/* Spine progress — grows with scroll */}
          <motion.div
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-linear-to-b from-cyan-400 via-purple-500 to-fuchsia-500 shadow-[0_0_14px_rgba(34,211,238,0.7)] md:left-1/2 md:-translate-x-1/2"
          />

          <ul className="space-y-10 md:space-y-14">
            {MILESTONES.map((m, i) => {
              const status = STATUS_META[m.status];
              const Icon = m.icon;
              const isLeft = i % 2 === 0;
              return (
                <motion.li
                  key={m.period}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="relative pl-12 md:pl-0"
                >
                  {/* Node on the spine */}
                  <motion.div
                    variants={nodeVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    className={cn(
                      "absolute left-4 top-1 z-10 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border backdrop-blur-md md:left-1/2",
                      status.node,
                      status.glow,
                    )}
                  >
                    {m.status === "current" && (
                      <span className="absolute inset-0 animate-ping rounded-full border border-cyan-400/60" />
                    )}
                    <Icon className="size-4" strokeWidth={2.2} />
                  </motion.div>

                  {/* Card */}
                  <div
                    className={cn(
                      "md:w-[calc(50%-2.75rem)]",
                      isLeft ? "md:mr-auto" : "md:ml-auto",
                    )}
                  >
                    <div
                      className={cn(
                        "group rounded-xl border bg-white/4 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 sm:p-6",
                        m.status === "current"
                          ? "border-cyan-400/40 shadow-[0_0_32px_rgba(34,211,238,0.12)] hover:border-cyan-400/70"
                          : "border-white/10 hover:border-purple-400/50 hover:shadow-[0_0_28px_rgba(168,85,247,0.15)]",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-cyan-400/90">
                          {m.period}
                        </span>
                        <Badge className={status.chip}>
                          {m.status === "shipped" && <Check className="size-3" />}
                          {m.status === "current" && (
                            <span className="size-1.5 animate-pulse rounded-full bg-cyan-400" />
                          )}
                          {status.label}
                        </Badge>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-cyan-300 sm:text-2xl">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {m.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {m.highlights.map((h) => (
                          <li
                            key={h}
                            className="rounded-md border border-white/10 bg-slate-950/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}