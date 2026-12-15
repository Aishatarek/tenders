import { ChevronDown, type LucideIcon } from "lucide-react";
import { useId, type ComponentProps } from "react";

interface SelectFieldProps extends Omit<ComponentProps<"select">, "id"> {
  label: string;
  icon: LucideIcon;
}

export function SelectField({
  label,
  icon: Icon,
  children,
  className = "",
  ...props
}: SelectFieldProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <Icon
          aria-hidden="true"
          strokeWidth={1.75}
          className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-brand"
        />
        <select
          id={id}
          className="block min-h-11 w-full appearance-none rounded-lg border border-line bg-white ps-10 pe-9 text-sm text-ink transition-colors hover:border-brand/50"
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}
