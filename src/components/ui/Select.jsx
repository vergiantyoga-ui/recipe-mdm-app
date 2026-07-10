import { ChevronDown } from "lucide-react";

export default function Select({ className = "", invalid = false, children, ...props }) {
  return (
    <div className="relative">
      <select
        className={`h-9 w-full appearance-none rounded-lg border bg-white px-3 pr-9 text-sm text-ink-900 transition-shadow focus-visible:outline-none focus-visible:shadow-focus ${
          invalid ? "border-red-300" : "border-ink-200"
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-400" />
    </div>
  );
}
