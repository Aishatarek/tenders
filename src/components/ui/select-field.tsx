import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps } from "react";

interface SelectFieldProps extends Omit<ComponentProps<"select">, "id"> {
  label: string;
}

export function SelectField({ label, children, className = "", ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className="block min-h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white ps-3 pe-10 text-sm text-slate-900 shadow-sm transition-colors hover:border-slate-400"
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-slate-500"
        />
      </div>
    </div>
  );
}
