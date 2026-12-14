import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface StateMessageProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** `alert` interrupts assistive tech; use it for errors only. */
  role?: "status" | "alert";
  tone?: "neutral" | "danger";
  children?: ReactNode;
}

/** An empty/error notice set like a printed note: a rule, a heading, a sentence. */
export function StateMessage({
  icon: Icon,
  title,
  description,
  role = "status",
  tone = "neutral",
  children,
}: StateMessageProps) {
  return (
    <div
      role={role}
      className={`border-t-2 py-10 ${tone === "danger" ? "border-accent" : "border-ink"}`}
    >
      <Icon
        aria-hidden="true"
        className={`size-6 ${tone === "danger" ? "text-accent" : "text-muted"}`}
        strokeWidth={1.5}
      />
      <h3 className="mt-3 font-display text-2xl font-semibold leading-snug">{title}</h3>
      <p className="mt-2 max-w-xl text-base leading-7 text-muted">{description}</p>
      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
