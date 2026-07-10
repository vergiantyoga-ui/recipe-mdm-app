import { Menu, Search, Bell } from "lucide-react";
import { useLocation } from "react-router-dom";
import { MODULES } from "../../data/modules";

export default function Topbar({ onMenuClick }) {
  const location = useLocation();
  const current = MODULES.find((m) => m.path === location.pathname);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-ink-100 bg-white/90 px-4 backdrop-blur sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-100 lg:hidden"
        aria-label="Buka menu navigasi"
      >
        <Menu size={19} />
      </button>

      <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-[13px] text-ink-400 sm:flex">
        <span>Recipe Master Data</span>
        {current && current.key !== "dashboard" && (
          <>
            <span className="text-ink-300">/</span>
            <span className="font-medium text-ink-700">{current.label}</span>
          </>
        )}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden sm:block">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            placeholder="Cari di seluruh master data..."
            className="h-9 w-64 rounded-lg border border-ink-200 bg-white pl-9 pr-3 text-[13px] placeholder:text-ink-400 focus-visible:outline-none focus-visible:shadow-focus"
          />
        </div>
        <button
          className="relative rounded-lg p-2 text-ink-500 hover:bg-ink-100"
          aria-label="Notifikasi"
        >
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
        </button>
      </div>
    </header>
  );
}
