import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition will-change-transform focus-ring";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-[0_18px_55px_-30px_hsl(var(--primary))] hover:translate-y-[-1px]",
  secondary:
    "glass neo text-foreground hover:translate-y-[-1px] glass-hover",
  ghost:
    "text-foreground/80 hover:text-foreground hover:bg-white/5",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  const cls = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={cls}>
      {children}
    </button>
  );
}
