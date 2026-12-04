"use client";

import { motion } from "framer-motion";
import {
  AtSign,
  Camera,
  Clapperboard,
  CodeXml,
  Database,
  MousePointerClick,
  Radar,
  Zap,
} from "lucide-react";
import { CATEGORY_META } from "@/lib/categories";
import { useAppRouter } from "@/lib/router";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const PROTOCOL_FEATURES = [
  {
    icon: Radar,
    title: "Real-time curation",
    description:
      "Our radar scans conferences, festivals, and tournaments across continents — only the best signals make it through.",
    accent: "text-cyan-400 border-cyan-400/40",
  },
  {
    icon: Database,
    title: "PostgreSQL-backed catalog",
    description:
      "Every event lives in a typed database served through a resilient API — ready to scale to millions of signals.",
    accent: "text-purple-400 border-purple-400/40",
  },
  {
    icon: MousePointerClick,
    title: "One click to the source",
    description:
      "No middlemen. Every event links straight to the organizer's official website for guaranteed ticketing.",
    accent: "text-emerald-400 border-emerald-400/40",
  },
] as const;

const SOCIALS = [
  { icon: Camera, label: "YUEVENT on Instagram", href: "https://instagram.com" },
  { icon: AtSign, label: "YUEVENT on X", href: "https://x.com" },
  { icon: CodeXml, label: "YUEVENT on GitHub", href: "https://github.com" },
  { icon: Clapperboard, label: "YUEVENT on YouTube", href: "https://youtube.com" },
] as const;

export function Footer() {
  const { goHome, goCategories, goAbout, setCategory } = useAppRouter();

  return (
    <footer className="relative mt-8">
      {/* ------ About band ------ */}
      <div id="about" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400"
            >
              {"// ABOUT_YUEVENT"}
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              Built for people who{" "}
              <span className="text-purple-400 [text-shadow:0_0_28px_rgba(192,132,252,0.5)]">
                chase the moment
              </span>
              .
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-md text-base leading-relaxed text-slate-400"
            >
              YUEVENT was born from a simple belief: the best moments of your
              life happen away from the screen. We built a discovery engine
              that makes those moments impossible to miss.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={goAbout}
                className="cursor-pointer font-mono text-xs uppercase tracking-[0.25em] text-cyan-300 underline-offset-4 transition-colors hover:text-cyan-200 hover:underline"
              >
                Read the full story →
              </button>
              <button
                type="button"
                onClick={goCategories}
                className="cursor-pointer font-mono text-xs uppercase tracking-[0.25em] text-slate-500 underline-offset-4 transition-colors hover:text-cyan-200 hover:underline"
              >
                Browse the grid →
              </button>
            </motion.div>
          </motion.div>

          <motion.ul
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-4"
          >
            {PROTOCOL_FEATURES.map((feature) => (
              <motion.li
                key={feature.title}
                variants={fadeUp}
                className="group flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all duration-300 hover:translate-x-1.5 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-lg border bg-slate-950/60 ${feature.accent}`}
                >
                  <feature.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* ------ Main footer ------ */}
      <div className="border-t border-white/10 bg-slate-950/60 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <button
                type="button"
                onClick={() => goHome()}
                className="flex w-fit cursor-pointer items-center gap-2.5"
                aria-label="YUEVENT — go to top"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                  <Zap className="size-5 text-slate-950" strokeWidth={2.5} />
                </span>
                <span className="font-display text-lg font-bold tracking-[0.18em] text-white">
                  YU<span className="text-cyan-300">EVENT</span>
                </span>
              </button>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                A futuristic event discovery engine — technology, music,
                business, gaming, and design on a single neon grid.
              </p>
              <div className="mt-5 flex gap-2">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                  >
                    <social.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            <nav aria-label="Footer navigation">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => goHome()}
                    className="cursor-pointer text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={goCategories}
                    className="cursor-pointer text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    Explore Events
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goHome("roadmap")}
                    className="cursor-pointer text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    Roadmap
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={goAbout}
                    className="cursor-pointer text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    About Us
                  </button>
                </li>
              </ul>
            </nav>

            <nav aria-label="Event categories">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {Object.values(CATEGORY_META).map((meta) => (
                  <li key={meta.value}>
                    <button
                      type="button"
                      onClick={() => setCategory(meta.value)}
                      className="flex cursor-pointer items-center gap-2 text-slate-400 transition-colors hover:text-cyan-300"
                    >
                      <span className={`size-1.5 rounded-full ${meta.dot}`} />
                      {meta.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
            <p className="font-mono text-xs text-slate-500">
              © 2026 YUEVENT — all frequencies reserved.
            </p>
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              All_Systems_Operational
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}