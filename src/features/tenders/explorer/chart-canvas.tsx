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

let fontApplied = false;

function applyPageFont() {
  if (fontApplied) return;
  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
  fontApplied = true;
}

interface ChartCanvasProps<T extends ChartType> {
  config: ChartConfiguration<T>;
  className?: string;
}

export function ChartCanvas<T extends ChartType>({ config, className }: ChartCanvasProps<T>) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    applyPageFont();
    const chart = new Chart(element, config);
    return () => chart.destroy();
  }, [config]);

  return (
    <div className={className}>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
