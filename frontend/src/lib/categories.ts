import {
  Sparkles,
  Cpu,
  Music2,
  Briefcase,
  Gamepad2,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import type { CategoryFilterValue, EventCategory } from "@/types/event";

export interface CategoryMeta {
  value: CategoryFilterValue;
  label: string;
  icon: LucideIcon;
  /** kelas badge glassmorphic per kategori */
  badge: string;
  /** warna titik indikator */
  dot: string;
}

export const CATEGORY_META: Record<EventCategory, CategoryMeta> = {
  technology: {
    value: "technology",
    label: "Technology",
    icon: Cpu,
    badge: "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
    dot: "bg-cyan-400",
  },
  music: {
    value: "music",
    label: "Music",
    icon: Music2,
    badge: "border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-300",
    dot: "bg-fuchsia-400",
  },
  business: {
    value: "business",
    label: "Business",
    icon: Briefcase,
    badge: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  gaming: {
    value: "gaming",
    label: "Gaming",
    icon: Gamepad2,
    badge: "border-violet-400/40 bg-violet-400/10 text-violet-300",
    dot: "bg-violet-400",
  },
  design: {
    value: "design",
    label: "Design",
    icon: PenTool,
    badge: "border-amber-400/40 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-400",
  },
};

export const ALL_META: CategoryMeta = {
  value: "all",
  label: "All Events",
  icon: Sparkles,
  badge: "border-white/20 bg-white/10 text-white",
  dot: "bg-white",
};

export const CATEGORY_ORDER: readonly CategoryFilterValue[] = [
  "all",
  "technology",
  "music",
  "business",
  "gaming",
  "design",
];

export function getCategoryMeta(value: CategoryFilterValue): CategoryMeta {
  return value === "all" ? ALL_META : CATEGORY_META[value];
}