"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Radar, RotateCcw } from "lucide-react";
import type { Event } from "@/types/event";
import { EventCard } from "@/components/EventCard";
import { Button } from "@/components/ui/button";
import { scaleIn } from "@/lib/motion";

interface EventGridProps {
  events: readonly Event[];
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  onSelect: (event: Event) => void;
  onResetFilters: () => void;
  savedOnly: boolean;
}

/** Responsive 1/2/3-column grid with animated filter enter/exit. */
export function EventGrid({
  events,
  isSaved,
  onToggleSave,
  onSelect,
  onResetFilters,
  savedOnly,
}: EventGridProps) {
  if (events.length === 0) {
    return (
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center rounded-2xl border border-dashed border-white/15 bg-white/3 px-6 py-20 text-center backdrop-blur-md"
      >
        <div className="relative flex size-20 items-center justify-center rounded-full border border-cyan-400/30">
          <span className="absolute inset-0 animate-ping rounded-full border border-cyan-400/20" />
          <Radar className="size-9 animate-pulse text-cyan-400/70" />
        </div>
        <h3 className="mt-6 font-display text-xl font-bold text-white">
          {savedOnly ? "No saved events yet" : "No event signals found"}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
          {savedOnly
            ? "Tap the bookmark icon on any event card to pin it here — saved permanently on your device."
            : "The radar couldn't find events matching your current filters or keyword. Try widening the search."}
        </p>
        <Button variant="outline" className="mt-6" onClick={onResetFilters}>
          <RotateCcw className="size-4" />
          Reset Filters
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      <AnimatePresence>
        {events.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            index={index}
            isSaved={isSaved(event.id)}
            onToggleSave={onToggleSave}
            onSelect={onSelect}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}