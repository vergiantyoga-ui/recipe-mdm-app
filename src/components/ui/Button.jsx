import { Loader2 } from "lucide-react";

const VARIANTS = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-card disabled:bg-ink-200 disabled:text-ink-400",
  secondary: "bg-white text-ink-700 border border-ink-200 hover:bg-ink-50 disabled:text-ink-300",
  danger: "bg-white text-red-600 border border-red-200 hover:bg-red-50 disabled:text-red-200",
  ghost: "bg-transparent text-ink-500 hover:bg-ink-100 hover:text-ink-700",
  dangerSolid: "bg-red-600 text-white hover:bg-red-700 shadow-card disabled:bg-red-200",
};

const SIZES = {
  sm: "h-8 px-3 text-[13px] gap-1.5",
  md: "h-9 px-3.5 text-sm gap-2",
  lg: "h-10 px-4 text-sm gap-2",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  loading = false,
  icon: Icon,
  className = "",
  children,
  disabled,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 size={15} className="animate-spin" /> : Icon ? <Icon size={15} /> : null}
      {children}
    </Component>
  );
}
