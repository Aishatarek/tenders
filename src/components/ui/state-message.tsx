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
  const iconTone =
    tone === "danger" ? "bg-red-50 text-red-700" : "bg-slate-100 text-slate-600";

  return (
    <div
      role={role}
      className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"
    >
      <span className={`mb-4 flex size-12 items-center justify-center rounded-full ${iconTone}`}>
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-600">{description}</p>
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}
