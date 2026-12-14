import {
  Briefcase,
  HardHat,
  Laptop,
  Package,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { TenderCategory } from "@/features/tenders/types";

interface CategoryTheme {
  /** Chart slice and legend dot. */
  color: string;
  /** Soft background for the category tile. */
  tint: string;
  /** Darker shade for the icon on the tint (keeps contrast). */
  ink: string;
  icon: LucideIcon;
}

/** One look per category, shared by the chart and the tender cards. */
export const CATEGORY_THEME: Record<TenderCategory, CategoryTheme> = {
  it: { color: "#4f46e5", tint: "#e3e6ff", ink: "#3730a3", icon: Laptop },
  construction: { color: "#f59e0b", tint: "#fdf0cf", ink: "#92560a", icon: HardHat },
  healthcare: { color: "#10b981", tint: "#d8f5e8", ink: "#056b4b", icon: Stethoscope },
  consulting: { color: "#8b5cf6", tint: "#ece4ff", ink: "#5b21b6", icon: Briefcase },
  maintenance: { color: "#ec4899", tint: "#fde3f0", ink: "#a3175f", icon: Wrench },
  supplies: { color: "#0ea5e9", tint: "#dcf1fc", ink: "#055f8e", icon: Package },
};
