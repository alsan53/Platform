"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Compass, Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppRouter } from "@/lib/router";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

interface NavbarProps {
  savedCount: number;
  onShowSaved: () => void;
}

/**
 * Navbar YUEVENT — navigasi SPA lewat hash router.
 * Home · Categories · About — masing-masing view SPA (`#/`, `#/categories`, `#/about`).
 */
export function Navbar({ savedCount, onShowSaved }: NavbarProps) {
  const { viewRoute, goHome, goCategories, goAbout } = useAppRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    {
      key: "home",
      label: "Home",
      active: viewRoute.name === "home",
      onClick: () => goHome(),
    },
    {
      key: "categories",
      label: "Categories",
      active: viewRoute.name === "categories",
      onClick: () => goCategories(),
    },
    {
      key: "about",
      label: "About",
      active: viewRoute.name === "about",
      onClick: () => goAbout(),
    },
  ] as const;

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-all duration-500",
        scrolled
          ? "border-white/10 bg-slate-950/80 shadow-[0_8px_40px_rgba(2,6,23,0.8)] backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => goHome()}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label="YUEVENT — go to top"
        >
          <span className="relative flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-cyan-400 to-blue-600 shadow-[0_0_20px_rgba(34,211,238,0.45)] transition-shadow group-hover:shadow-[0_0_32px_rgba(34,211,238,0.7)]">
            <Zap className="size-5 text-slate-950" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.18em] text-white">
            YU<span className="text-cyan-300">EVENT</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <button
              key={link.key}
              type="button"
              onClick={link.onClick}
              className={cn(
                "relative cursor-pointer rounded-md px-3 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:bg-cyan-400 after:shadow-[0_0_8px_rgba(34,211,238,0.9)] after:transition-transform after:duration-300 after:content-['']",
                link.active
                  ? "text-cyan-300 after:scale-x-100"
                  : "text-slate-300 after:scale-x-0 hover:text-cyan-300 hover:after:scale-x-100",
              )}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onShowSaved}
            className="relative h-9 gap-1.5"
            aria-label={`View ${savedCount} saved events`}
          >
            <Bookmark
              className={cn(
                "size-4",
                savedCount > 0 && "fill-cyan-400 text-cyan-400",
              )}
            />
            <span className="hidden sm:inline">Saved</span>
            <span
              className={cn(
                "flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[10px] tabular-nums transition-colors",
                savedCount > 0
                  ? "bg-cyan-400 text-slate-950"
                  : "bg-white/10 text-slate-400",
              )}
            >
              {savedCount}
            </span>
          </Button>
          <Button size="sm" className="hidden h-9 sm:inline-flex" onClick={goCategories}>
            <Compass className="size-4" />
            Explore
          </Button>
          <Button
            variant="ghost"
            size="iconSm"
            className="size-9 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => {
                    link.onClick();
                    setMenuOpen(false);
                  }}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-cyan-400/10 hover:text-cyan-300",
                    link.active ? "text-cyan-300" : "text-slate-200",
                  )}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}