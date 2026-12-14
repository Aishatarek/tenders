import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "link";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-brand px-5 text-white shadow-sm hover:bg-brand-dark disabled:bg-brand/50",
  secondary:
    "border border-brand/40 bg-white px-4 text-brand hover:bg-brand-soft disabled:border-line disabled:text-muted/60 disabled:hover:bg-white",
  link: "px-1 text-brand underline underline-offset-4 hover:text-brand-dark disabled:text-muted",
};

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
}

/** Shared by `<Button>` and link-styled buttons. 44px min height = comfortable touch target. */
export function buttonClasses(variant: Variant = "secondary", className = ""): string {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`;
}

export function Button({
  variant = "secondary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
