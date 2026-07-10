import { AlertTriangle, ShieldAlert } from "lucide-react";
import Button from "./Button";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Hapus",
  tone = "danger",
  blocked = false,
  blockedReason,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 animate-fade-in bg-ink-900/40" onClick={onClose} aria-hidden="true" />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-sm animate-slide-up rounded-xl2 bg-white p-5 shadow-popover"
      >
        <div className="flex items-start gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              blocked ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
            }`}
          >
            {blocked ? <ShieldAlert size={19} /> : <AlertTriangle size={19} />}
          </span>
          <div className="min-w-0">
            <h3 className="text-[15px] font-semibold text-ink-900">{title}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
              {blocked ? blockedReason : description}
            </p>
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={onClose}>
            {blocked ? "Tutup" : "Batal"}
          </Button>
          {!blocked && (
            <Button variant="dangerSolid" size="sm" onClick={onConfirm}>
              {confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
