import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps } from "react";

interface SelectFieldProps extends Omit<ComponentProps<"select">, "id"> {
  label: string;
}

export function SelectField({ label, children, className = "", ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-xs font-semibold text-muted">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className="block min-h-11 w-full appearance-none rounded-sm border border-rule bg-field ps-3 pe-9 text-sm text-ink transition-colors hover:border-ink"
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
