export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-sm bg-paper-deep motion-reduce:animate-none ${className}`}
    />
  );
}
