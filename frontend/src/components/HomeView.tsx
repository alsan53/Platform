"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Event } from "@/types/event";
import { Hero, EventTicker } from "@/components/Hero";
import { EventGrid } from "@/components/EventGrid";
import { RoadmapSection } from "@/components/RoadmapSection";
import { Button } from "@/components/ui/button";
import { useAppRouter } from "@/lib/router";
import { fadeUp } from "@/lib/motion";

interface HomeViewProps {
  events: readonly Event[];
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  onSelect: (event: Event) => void;
}

/**
 * Landing "home": hero, ticker, preview latest signals, dan mission roadmap.
 */
export function HomeView({
  events,
  isSaved,
  onToggleSave,
  onSelect,
}: HomeViewProps) {
  const { goCategories } = useAppRouter();

  const featured = useMemo(
    () => events.find((e) => e.featured) ?? events[0],
    [events],
  );

  const latestSignals = useMemo(
    () =>
      [...events]
        .sort(
          (a, b) =>
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
        )
        .slice(0, 3),
    [events],
  );

  return (
    <>
      <Hero events={events} featured={featured} />
      <EventTicker events={events} />

      {/* Latest signals preview */}
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
              {"// LATEST_SIGNALS"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Fresh from the Grid
            </h2>
          </div>
          <Button variant="outline" onClick={goCategories}>
            Open Full Catalog
            <ArrowRight className="size-4" />
          </Button>
        </motion.div>

        <div className="mt-8">
          <EventGrid
            events={latestSignals}
            isSaved={isSaved}
            onToggleSave={onToggleSave}
            onSelect={onSelect}
            onResetFilters={goCategories}
            savedOnly={false}
          />
        </div>
      </section>

      <RoadmapSection />
    </>
  );
}