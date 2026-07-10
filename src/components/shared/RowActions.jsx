import { Eye, Pencil, Trash2 } from "lucide-react";

export default function RowActions({ onView, onEdit, onDelete }) {
  return (
    <div className="flex items-center justify-end gap-1">
      {onView && (
        <button
          onClick={onView}
          aria-label="Lihat detail"
          title="Lihat detail"
          className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-700"
        >
          <Eye size={15} />
        </button>
      )}
      {onEdit && (
        <button
          onClick={onEdit}
          aria-label="Edit"
          title="Edit"
          className="rounded-md p-1.5 text-ink-400 hover:bg-brand-50 hover:text-brand-600"
        >
          <Pencil size={15} />
        </button>
      )}
      {onDelete && (
        <button
          onClick={onDelete}
          aria-label="Hapus"
          title="Hapus"
          className="rounded-md p-1.5 text-ink-400 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={15} />
        </button>
      )}
    </div>
  );
}
