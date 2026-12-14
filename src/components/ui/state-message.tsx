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

export function StateMessage({
  icon: Icon,
  title,
  description,
  role = "status",
  tone = "neutral",
  children,
}: StateMessageProps) {
  const iconTone = tone === "danger" ? "bg-red-50 text-red-700" : "bg-brand-soft text-brand";

  return (
    <div
      role={role}
      className="flex flex-col items-center rounded-2xl bg-white px-6 py-14 text-center shadow-card"
    >
      <span className={`flex size-14 items-center justify-center rounded-full ${iconTone}`}>
        <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
      </span>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-6 text-muted">{description}</p>
      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
