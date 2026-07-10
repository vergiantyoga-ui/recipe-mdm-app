export default function FormField({ label, required, error, hint, children, htmlFor }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-[12.5px] font-medium text-red-600">{error}</p>
      ) : hint ? (
        <p className="text-[12.5px] text-ink-400">{hint}</p>
      ) : null}
    </div>
  );
}
