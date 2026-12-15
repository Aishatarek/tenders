import {
  Briefcase,
  HardHat,
  Laptop,
  Package,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { TenderCategory, TenderStatus } from "@/features/tenders/types";

interface CategoryTheme {
  color: string;
  icon: LucideIcon;
}

export const CATEGORY_THEME: Record<TenderCategory, CategoryTheme> = {
  it: { color: "#1b3057", icon: Laptop },
  construction: { color: "#27437a", icon: HardHat },
  healthcare: { color: "#4a6aa3", icon: Stethoscope },
  consulting: { color: "#7791bf", icon: Briefcase },
  maintenance: { color: "#a6b8d8", icon: Wrench },
  supplies: { color: "#cfd9ea", icon: Package },
};

interface StatusTheme {
  badge: string;
  color: string;
}

export const STATUS_THEME: Record<TenderStatus, StatusTheme> = {
  open: { badge: "bg-green-50 text-green-800", color: "#4d8b73" },
  closing_soon: { badge: "bg-amber-50 text-amber-900", color: "#c4923c" },
  closed: { badge: "bg-slate-100 text-slate-700", color: "#a3a9b5" },
  awarded: { badge: "bg-brand-soft text-brand-dark", color: "#27437a" },
};
