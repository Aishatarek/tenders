import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface StateMessageProps {
  icon: LucideIcon;
  title: string;
  description: string;
  role?: "status" | "alert";
  tone?: "neutral" | "danger";
  headingLevel?: 1 | 2 | 3;
  children?: ReactNode;
}

export function StateMessage({
  icon: Icon,
  title,
  description,
  role = "status",
  tone = "neutral",
  headingLevel = 3,
  children,
}: StateMessageProps) {
  const Heading = `h${headingLevel}` as const;
  const iconTone = tone === "danger" ? "bg-red-50 text-red-700" : "bg-brand-soft text-brand";

  return (
    <div
      role={role}
      className="flex flex-col items-center rounded-xl bg-white px-6 py-14 text-center shadow-card"
    >
      <span className={`flex size-14 items-center justify-center rounded-full ${iconTone}`}>
        <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
      </span>
      <Heading className="mt-4 text-lg font-bold">{title}</Heading>
      <p className="mt-1.5 max-w-md text-sm leading-6 text-muted">{description}</p>
      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
