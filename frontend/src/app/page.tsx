"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { RefreshCw, TriangleAlert } from "lucide-react";
import type { Event } from "@/types/event";
import { useEvents } from "@/hooks/useEvents";
import { useSavedEvents } from "@/hooks/useSavedEvents";
import { AppRouterProvider, useAppRouter } from "@/lib/router";
import { GridBackground } from "@/components/GridBackground";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { HomeView } from "@/components/HomeView";
import { ExploreView } from "@/components/ExploreView";
import { AboutView } from "@/components/AboutView";
import { EventModal } from "@/components/EventModal";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { EASE } from "@/lib/motion";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <AppRouterProvider>
        <AppShell />
      </AppRouterProvider>
    </MotionConfig>
  );
}

/**
 * Shell orkestrasi SPA — view (home | categories) ditukar dengan transisi
 * Framer Motion; route #/events/{slug} membuka modal detail di atas view
 * aktif tanpa meninggalkan halaman (scroll & state view tetap utuh).
 */
function AppShell() {
  const { route, viewRoute, navigate, back } = useAppRouter();
  const { events, isLoading, error, source, refetch } = useEvents();
  const { savedCount, isSaved, toggleSave } = useSavedEvents();
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    const titles: Record<typeof viewRoute.name, string> = {
      home: "YUEVENT — Discover the Events of Tomorrow",
      categories: "Categories — YUEVENT",
      about: "About — YUEVENT",
    };
    document.title =
      route.name === "event" ? "Event — YUEVENT" : titles[viewRoute.name];
  }, [route.name, viewRoute]);

  const activeEvent =
    route.name === "event"
      ? (events.find((e) => e.slug === route.slug) ?? null)
      : null;

  /* Deep-link ke slug tak dikenal → kembali ke grid. */
  useEffect(() => {
    if (route.name === "event" && !isLoading && !activeEvent) back();
  }, [route, isLoading, activeEvent, back]);

  const openEvent = useCallback(
    (event: Event) => navigate({ name: "event", slug: event.slug }),
    [navigate],
  );

  const showSaved = useCallback(() => {
    setSavedOnly(true);
    navigate({ name: "categories", category: "all" });
  }, [navigate, setSavedOnly]);

  return (
    <>
      <GridBackground />

      {/* Boot overlay — fade/scale-out saat katalog siap */}
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      {!isLoading && (
        <>
          <Navbar savedCount={savedCount} onShowSaved={showSaved} />

          {error ? (
            /* ---------- Error state + retry ---------- */
            <section className="flex min-h-[85vh] items-center justify-center px-4 pt-20">
              <div className="w-full max-w-md rounded-2xl border border-rose-400/30 bg-slate-900/60 p-10 text-center backdrop-blur-md">
                <TriangleAlert className="mx-auto size-12 text-rose-400" />
                <h1 className="mt-5 font-display text-2xl font-bold text-white">
                  Grid Connection Lost
                </h1>
                <p className="mt-2 font-mono text-xs text-rose-300/80">{error}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  The catalog couldn&apos;t be reached. Check your connection and
                  run the scan again.
                </p>
                <Button className="mt-6" onClick={refetch}>
                  <RefreshCw className="size-4" />
                  Retry Scan
                </Button>
              </div>
            </section>
          ) : (
            <motion.main
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* SPA view transition — route event TIDAK menukar view. */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={viewRoute.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {viewRoute.name === "home" ? (
                    <HomeView
                      events={events}
                      isSaved={isSaved}
                      onToggleSave={toggleSave}
                      onSelect={openEvent}
                    />
                  ) : viewRoute.name === "about" ? (
                    <AboutView />
                  ) : (
                    <ExploreView
                      events={events}
                      source={source}
                      savedOnly={savedOnly}
                      onSavedOnlyChange={setSavedOnly}
                      isSaved={isSaved}
                      onToggleSave={toggleSave}
                      onSelect={openEvent}
                      onShowSaved={showSaved}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              <Footer />
            </motion.main>
          )}

          {/* Modal detail — terbuka lewat route #/events/{slug} */}
          <EventModal
            event={activeEvent}
            open={route.name === "event"}
            isSaved={activeEvent ? isSaved(activeEvent.id) : false}
            onClose={back}
            onToggleSave={toggleSave}
          />
        </>
      )}
    </>
  );
}

/* Catatan: savedOnly diangkat ke shell agar tombol "Saved" di navbar
   bisa mengaktifkan filter sekaligus menavigasi ke view categories. */