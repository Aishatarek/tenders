export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-brand-soft motion-reduce:animate-none ${className}`}
    />
  );
}
