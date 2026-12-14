import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "link";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-ink px-5 text-paper hover:bg-accent disabled:bg-muted disabled:hover:bg-muted",
  secondary:
    "border border-ink px-4 text-ink hover:bg-ink hover:text-paper disabled:border-rule disabled:text-muted disabled:hover:bg-transparent",
  // Looks like text, not a button; still a 44px-tall hit area.
  link: "px-1 text-ink underline decoration-1 underline-offset-4 hover:text-accent disabled:text-muted",
};

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
}

/** Shared by `<Button>` and link-styled buttons. 44px min height = comfortable touch target. */
export function buttonClasses(variant: Variant = "secondary", className = ""): string {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded-sm text-sm font-semibold transition-colors disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`;
}

export function Button({
  variant = "secondary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
