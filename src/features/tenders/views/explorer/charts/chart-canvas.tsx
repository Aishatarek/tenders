"use client";

import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  DoughnutController,
  Legend,
  LinearScale,
  Tooltip,
  type ChartConfiguration,
  type ChartType,
} from "chart.js";
import { useEffect, useRef } from "react";

// Register only what the dashboard uses, so the bundle stays small.
Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  Legend,
  LinearScale,
  Tooltip,
);

interface ChartCanvasProps<T extends ChartType> {
  /** Memoise this: the chart is rebuilt whenever it changes. */
  config: ChartConfiguration<T>;
  className?: string;
}

/**
 * Thin Chart.js wrapper: draws into a canvas after mount (never on the
 * server) and destroys the chart on change or unmount. The canvas is
 * decorative; callers render the same numbers as HTML next to it.
 */
export function ChartCanvas<T extends ChartType>({ config, className }: ChartCanvasProps<T>) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
    const chart = new Chart(element, config);
    return () => chart.destroy();
  }, [config]);

  return (
    <div className={className}>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
