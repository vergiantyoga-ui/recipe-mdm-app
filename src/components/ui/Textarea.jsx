export default function Textarea({ className = "", invalid = false, ...props }) {
  return (
    <textarea
      className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-ink-400 transition-shadow focus-visible:outline-none focus-visible:shadow-focus ${
        invalid ? "border-red-300" : "border-ink-200"
      } ${className}`}
      {...props}
    />
  );
}
