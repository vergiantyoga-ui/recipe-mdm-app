// Scrollable checkbox list — used for selecting parameters/equipment by id.
export default function CheckList({ options, value, onChange, getLabel = (o) => o.name, getValue = (o) => o.id, emptyLabel = "Tidak ada opsi tersedia." }) {
  const toggle = (val) => {
    if (value.includes(val)) onChange(value.filter((v) => v !== val));
    else onChange([...value, val]);
  };

  if (options.length === 0) {
    return <p className="rounded-lg border border-dashed border-ink-200 px-3 py-3 text-[13px] text-ink-400">{emptyLabel}</p>;
  }

  return (
    <div className="flex max-h-44 flex-col gap-0.5 overflow-y-auto rounded-lg border border-ink-200 p-1.5">
      {options.map((opt) => {
        const val = getValue(opt);
        const checked = value.includes(val);
        return (
          <label
            key={val}
            className={`flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[13px] ${
              checked ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-ink-50"
            }`}
          >
            <input type="checkbox" checked={checked} onChange={() => toggle(val)} className="h-3.5 w-3.5 accent-brand-600" />
            {getLabel(opt)}
          </label>
        );
      })}
    </div>
  );
}
