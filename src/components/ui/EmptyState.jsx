export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      {Icon && (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 text-ink-400">
          <Icon size={22} />
        </span>
      )}
      <div>
        <p className="text-sm font-semibold text-ink-700">{title}</p>
        {description && <p className="mt-1 max-w-xs text-[13px] text-ink-400">{description}</p>}
      </div>
      {action}
    </div>
  );
}
