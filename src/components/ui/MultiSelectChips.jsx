// Toggle-chip multi-select — used for Plant / Jenis Proses style fields.
export default function MultiSelectChips({ options, value, onChange, colorClass = "brand" }) {
  const toggle = (opt) => {
    if (value.includes(opt)) onChange(value.filter((v) => v !== opt));
    else onChange([...value, opt]);
  };

  const active =
    colorClass === "brand"
      ? "bg-brand-600 text-white border-brand-600"
      : "bg-ink-900 text-white border-ink-900";

  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const selected = value.includes(opt);
        return (
          <button
            type="button"
            key={opt}
            onClick={() => toggle(opt)}
            aria-pressed={selected}
            className={`rounded-full border px-3 py-1 text-[13px] font-medium transition-colors ${
              selected ? active : "border-ink-200 bg-white text-ink-600 hover:bg-ink-50"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
