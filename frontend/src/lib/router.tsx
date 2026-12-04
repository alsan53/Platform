"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CategoryFilterValue } from "@/types/event";

/* ------------------------------------------------------------------ */
/*  YUEVENT — SPA hash router.                                         */
/*  #/                        → home view                              */
/*  #/categories              → explore grid (all categories)          */
/*  #/categories/{category}   → explore grid, filter ter-set           */
/*  #/about                   → about view (story, name, feedback)     */
/*  #/events/{slug}           → modal detail di atas view saat ini     */
/*  Back/forward browser bekerja penuh; deep-link dapat dibagikan.     */
/* ------------------------------------------------------------------ */

export type Route =
  | { name: "home" }
  | { name: "categories"; category: CategoryFilterValue }
  | { name: "about" }
  | { name: "event"; slug: string };

/** View dasar yang terlihat di belakang (route event hanya menambah modal). */
export type ViewRoute = Exclude<Route, { name: "event" }>;

const CATEGORY_VALUES: readonly string[] = [
  "all",
  "technology",
  "music",
  "business",
  "gaming",
  "design",
];

export function parseHash(rawHash: string): Route {
  const clean = rawHash
    .replace(/^#/, "")
    .replace(/^\//, "")
    .replace(/\/+$/, "")
    .trim();
  if (!clean || clean === "home") return { name: "home" };
  const [section, param] = clean.split("/");
  if (section === "about") return { name: "about" };
  if (section === "categories" || section === "explore") {
    const raw = (param ?? "all").toLowerCase();
    const category = (
      CATEGORY_VALUES.includes(raw) ? raw : "all"
    ) as CategoryFilterValue;
    return { name: "categories", category };
  }
  if (section === "events" && param) {
    try {
      return { name: "event", slug: decodeURIComponent(param) };
    } catch {
      return { name: "event", slug: param };
    }
  }
  return { name: "home" };
}

export function hashFor(route: Route): string {
  switch (route.name) {
    case "home":
      return "#/";
    case "categories":
      return route.category === "all"
        ? "#/categories"
        : `#/categories/${route.category}`;
    case "about":
      return "#/about";
    case "event":
      return `#/events/${encodeURIComponent(route.slug)}`;
  }
}

export interface AppRouterValue {
  /** Route penuh — termasuk route modal `event`. */
  route: Route;
  /** View dasar yang dirender (home | categories). */
  viewRoute: ViewRoute;
  navigate: (route: Route) => void;
  back: () => void;
  goHome: (anchor?: string) => void;
  goCategories: () => void;
  goAbout: () => void;
  setCategory: (category: CategoryFilterValue) => void;
  openEventBySlug: (slug: string) => void;
}

const AppRouterContext = createContext<AppRouterValue | null>(null);

export function AppRouterProvider({ children }: { children: ReactNode }) {
  const [routerState, setRouterState] = useState<{
    route: Route;
    viewRoute: ViewRoute;
  }>({
    route: { name: "home" },
    viewRoute: { name: "home" },
  });
  const { route, viewRoute } = routerState;
  const anchorRef = useRef<string | null>(null);
  const forceTopRef = useRef(false);
  const prevViewNameRef = useRef<ViewRoute["name"]>("home");

  const syncRoute = useCallback((next: Route) => {
    setRouterState((current) => ({
      route: next,
      viewRoute: next.name === "event" ? current.viewRoute : next,
    }));
  }, []);

  /* Sinkronisasi URL → state */
  useEffect(() => {
    const apply = () => syncRoute(parseHash(window.location.hash));
    apply();
    window.addEventListener("hashchange", apply);
    window.addEventListener("popstate", apply);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("popstate", apply);
    };
  }, [syncRoute]);

  /* Koreografi scroll antar view */
  useEffect(() => {
    if (route.name === "event") return;
    if (anchorRef.current) {
      const anchor = anchorRef.current;
      anchorRef.current = null;
      forceTopRef.current = false;
      prevViewNameRef.current = route.name;
      const timer = window.setTimeout(() => {
        document
          .getElementById(anchor)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 140);
      return () => window.clearTimeout(timer);
    }
    const shouldTop =
      forceTopRef.current || prevViewNameRef.current !== route.name;
    forceTopRef.current = false;
    prevViewNameRef.current = route.name;
    if (shouldTop) window.scrollTo({ top: 0, left: 0 });
  }, [route]);

  const navigate = useCallback((next: Route) => {
    const hash = hashFor(next);
    if (window.location.hash === hash) {
      syncRoute(next); // hash sama — pancing ulang agar efek scroll jalan
    } else {
      window.location.hash = hash;
    }
  }, [syncRoute]);

  const back = useCallback(() => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.hash = hashFor({ name: "home" });
    }
  }, []);

  const goHome = useCallback(
    (anchor?: string) => {
      if (anchor) {
        anchorRef.current = anchor;
      } else {
        forceTopRef.current = true;
      }
      navigate({ name: "home" });
    },
    [navigate],
  );

  const goCategories = useCallback(() => {
    navigate({ name: "categories", category: "all" });
  }, [navigate]);

  const goAbout = useCallback(() => {
    forceTopRef.current = true;
    navigate({ name: "about" });
  }, [navigate]);

  const setCategory = useCallback(
    (category: CategoryFilterValue) => {
      navigate({ name: "categories", category });
    },
    [navigate],
  );

  const openEventBySlug = useCallback(
    (slug: string) => {
      navigate({ name: "event", slug });
    },
    [navigate],
  );

  const value = useMemo<AppRouterValue>(
    () => ({
      route,
      viewRoute,
      navigate,
      back,
      goHome,
      goCategories,
      goAbout,
      setCategory,
      openEventBySlug,
    }),
    [
      route,
      viewRoute,
      navigate,
      back,
      goHome,
      goCategories,
      goAbout,
      setCategory,
      openEventBySlug,
    ],
  );

  return (
    <AppRouterContext.Provider value={value}>
      {children}
    </AppRouterContext.Provider>
  );
}

export function useAppRouter(): AppRouterValue {
  const ctx = useContext(AppRouterContext);
  if (!ctx) {
    throw new Error("useAppRouter must be used inside <AppRouterProvider>.");
  }
  return ctx;
}