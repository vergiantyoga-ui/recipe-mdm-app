export default function PageHeader({ icon: Icon, color, title, description, epic, actions }) {
  return (
    <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-3">
        {Icon && (
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${color}17`, color }}
          >
            <Icon size={20} />
          </span>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-[19px] font-semibold text-ink-900">{title}</h1>
            {epic && (
              <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-medium text-ink-500">
                {epic}
              </span>
            )}
          </div>
          {description && <p className="mt-1 text-[13.5px] text-ink-500">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
