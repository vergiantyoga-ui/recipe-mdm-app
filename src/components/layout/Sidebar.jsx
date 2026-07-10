import { NavLink } from "react-router-dom";
import { Boxes, Database } from "lucide-react";
import { MODULES } from "../../data/modules";

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-ink-100 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-14 items-center gap-2.5 border-b border-ink-100 px-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Boxes size={17} />
        </span>
        <div className="leading-tight">
          <p className="text-[13.5px] font-semibold text-ink-900">Recipe MDM</p>
          <p className="text-[11px] text-ink-400">BR Online · FRO MES</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <NavLink
          to="/"
          onClick={onNavigate}
          className={({ isActive }) =>
            `mb-4 flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
              isActive ? "bg-brand-50 text-brand-700" : "text-ink-500 hover:bg-ink-50 hover:text-ink-700"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md"
                style={{ backgroundColor: isActive ? "#5B62E81A" : "#F1F2F4", color: isActive ? "#5B62E8" : "#8A909D" }}
              >
                <Boxes size={15} />
              </span>
              Ringkasan
            </>
          )}
        </NavLink>

        <p className="mb-1.5 flex items-center gap-1.5 px-3 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
          <Database size={12} /> Recipe Master Data
        </p>
        <ul className="flex flex-col gap-0.5">
          {MODULES.filter((m) => m.key !== "dashboard").map((m) => (
            <li key={m.key}>
              <NavLink
                to={m.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive ? "bg-ink-100 text-ink-900" : "text-ink-500 hover:bg-ink-50 hover:text-ink-700"
                  }`
                }
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-md"
                  style={{ backgroundColor: `${m.color}17`, color: m.color }}
                >
                  <m.icon size={15} />
                </span>
                <span className="flex-1">{m.label}</span>
                <span className="text-[10.5px] font-medium text-ink-300">{m.epic}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-ink-100 px-4 py-3">
        <div className="flex items-center gap-2.5 rounded-lg bg-ink-50 px-3 py-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-200 text-[12px] font-semibold text-ink-600">
            AD
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-medium text-ink-700">Admin RDP</p>
            <p className="truncate text-[11.5px] text-ink-400">Role: Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
