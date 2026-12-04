"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  ChevronDown,
  Database,
  Search,
  X,
} from "lucide-react";
import type { CategoryFilterValue, Event, SortOption } from "@/types/event";
import { CategoryFilter } from "@/components/CategoryFilter";
import { EventGrid } from "@/components/EventGrid";
import { Button } from "@/components/ui/button";
import { useAppRouter } from "@/lib/router";
import { getCategoryMeta } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";

interface ExploreViewProps {
  events: readonly Event[];
  source: "database" | "mock" | null;
  savedOnly: boolean;
  onSavedOnlyChange: (value: boolean) => void;
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  onSelect: (event: Event) => void;
  onShowSaved: () => void;
}

/**
 * SPA "Categories" view — category filter (bound to the hash route), search,
 * sorting, and the catalog grid. Single merged view for the navbar.
 */
export function ExploreView({
  events,
  source,
  savedOnly,
  onSavedOnlyChange,
  isSaved,
  onToggleSave,
  onSelect,
  onShowSaved,
}: ExploreViewProps) {
  const { viewRoute, setCategory } = useAppRouter();
  const category: CategoryFilterValue =
    viewRoute.name === "categories" ? viewRoute.category : "all";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("date-asc");

  const savedCount = useMemo(
    () => events.filter((e) => isSaved(e.id)).length,
    [events, isSaved],
  );

  const counts = useMemo<Record<CategoryFilterValue, number>>(() => {
    const base: Record<CategoryFilterValue, number> = {
      all: events.length,
      technology: 0,
      music: 0,
      business: 0,
      gaming: 0,
      design: 0,
    };
    for (const e of events) base[e.category] += 1;
    return base;
  }, [events]);

  const filteredEvents = useMemo<readonly Event[]>(() => {
    const q = search.trim().toLowerCase();
    const result = events.filter((e) => {
      if (category !== "all" && e.category !== category) return false;
      if (savedOnly && !isSaved(e.id)) return false;
      if (q.length === 0) return true;
      const haystack = [
        e.title,
        e.description,
        e.city,
        e.country,
        e.venue,
        e.organizer,
        getCategoryMeta(e.category).label,
        ...e.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    return [...result].sort((a, b) => {
      const diff =
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
      return sort === "date-desc" ? -diff : diff;
    });
  }, [events, category, search, savedOnly, isSaved, sort]);

  const hasActiveFilters =
    category !== "all" || search.trim() !== "" || savedOnly;

  const resetFilters = () => {
    setSearch("");
    setSort("date-asc");
    onSavedOnlyChange(false);
    setCategory("all");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 pt-24 sm:px-6 sm:pt-28 lg:px-8">
      {/* Header */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
            {"// EVENT_CATALOG"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Explore Every Event
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span
            title={
              source === "database"
                ? "Catalog served live from PostgreSQL via Drizzle ORM"
                : "API unreachable — showing the typed mock catalog"
            }
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider",
              source === "database"
                ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                : "border-amber-400/40 bg-amber-400/10 text-amber-300",
            )}
          >
            <Database className="size-3" />
            {source === "database" ? "Postgres Live" : "Mock Mode"}
          </span>
          <span className="font-mono text-xs tabular-nums text-slate-500">
            {filteredEvents.length}/{events.length} SIGNALS
          </span>
        </div>
      </motion.div>

      {/* Sticky toolbar */}
      <div className="sticky top-16 z-30 -mx-4 mt-8 space-y-3 border-b border-white/5 bg-slate-950/85 px-4 py-4 backdrop-blur-xl sm:-mx-2 sm:px-2">
        <CategoryFilter active={category} counts={counts} onChange={setCategory} />
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search */}
          <div className="relative min-w-0 flex-1 basis-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events, cities, or topics…"
              aria-label="Search events"
              className="h-10 w-full rounded-lg border border-white/10 bg-white/5 pl-9 pr-9 text-sm text-slate-100 backdrop-blur-md outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/60 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] [&::-webkit-search-cancel-button]:hidden"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-cyan-300"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <label htmlFor="sort-events" className="sr-only">
              Sort events
            </label>
            <select
              id="sort-events"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-10 cursor-pointer appearance-none rounded-lg border border-white/10 bg-white/5 pl-3 pr-9 text-sm text-slate-200 backdrop-blur-md outline-none transition-colors focus:border-cyan-400/60"
            >
              <option value="date-asc">Date — Soonest</option>
              <option value="date-desc">Date — Latest</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          </div>

          {/* Saved toggle */}
          <button
            type="button"
            onClick={() => onSavedOnlyChange(!savedOnly)}
            aria-pressed={savedOnly}
            className={cn(
              "flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-all duration-300",
              savedOnly
                ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200",
            )}
          >
            <Bookmark className={cn("size-4", savedOnly && "fill-cyan-300")} />
            Saved
            <span className="font-mono text-xs tabular-nums">{savedCount}</span>
          </button>

          {hasActiveFilters ? (
            <Button variant="ghost" size="sm" className="h-10" onClick={resetFilters}>
              <X className="size-3.5" />
              Reset
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="hidden h-10 md:inline-flex"
              onClick={onShowSaved}
            >
              <Bookmark className="size-3.5" />
              Browse saved
            </Button>
          )}
        </div>
      </div>

      {/* Active filter summary */}
      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
        Showing {filteredEvents.length} events ·{" "}
        <span className="text-cyan-400/80">{getCategoryMeta(category).label}</span>
        {savedOnly && <span className="text-purple-400"> · saved</span>}
        {search.trim() && (
          <span className="text-slate-400"> · &ldquo;{search.trim()}&rdquo;</span>
        )}
      </p>

      <div className="mt-6">
        <EventGrid
          events={filteredEvents}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
          onSelect={onSelect}
          onResetFilters={resetFilters}
          savedOnly={savedOnly}
        />
      </div>
    </section>
  );
}