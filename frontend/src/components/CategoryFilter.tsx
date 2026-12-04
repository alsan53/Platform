"use client";

import { motion } from "framer-motion";
import type { CategoryFilterValue } from "@/types/event";
import { CATEGORY_ORDER, getCategoryMeta } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { SPRING } from "@/lib/motion";

interface CategoryFilterProps {
  active: CategoryFilterValue;
  counts: Readonly<Record<CategoryFilterValue, number>>;
  onChange: (value: CategoryFilterValue) => void;
}

/**
 * Tab kategori pill horizontal yang dapat di-scroll.
 * Tab aktif mendapat gradient neon + glow yang "meluncur" via layoutId.
 */
export function CategoryFilter({ active, counts, onChange }: CategoryFilterProps) {
  return (
    <div
      id="kategori"
      role="tablist"
      aria-label="Filter events by category"
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1.5 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {CATEGORY_ORDER.map((value) => {
        const meta = getCategoryMeta(value);
        const Icon = meta.icon;
        const isActive = active === value;
        return (
          <button
            key={value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(value)}
            className={cn(
              "relative flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70",
              isActive
                ? "border-transparent text-slate-950"
                : "border-white/10 bg-white/5 text-slate-300 backdrop-blur-md hover:border-cyan-400/50 hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(34,211,238,0.2)]",
            )}
          >
            {isActive && (
              <motion.span
                layoutId="category-active-glow"
                transition={SPRING}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_24px_rgba(34,211,238,0.55)]"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Icon className="size-4" strokeWidth={2.2} />
              {meta.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-px font-mono text-[10px] tabular-nums",
                  isActive ? "bg-slate-950/25 text-slate-900" : "bg-white/10 text-slate-400",
                )}
              >
                {counts[value] ?? 0}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}