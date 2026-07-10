import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MODULES } from "../data/modules";
import { initialEquipment } from "../data/equipment";
import { initialParameters } from "../data/parameters";
import { initialProcesses } from "../data/processes";
import { initialMachines } from "../data/machines";
import { initialLossTolerance } from "../data/lossTolerance";

const COUNTS = {
  equipment: initialEquipment.length,
  parameter: initialParameters.length,
  process: initialProcesses.length,
  machine: initialMachines.length,
  loss: initialLossTolerance.length,
};

const COMPLETENESS = {
  equipment: 100,
  parameter: 100,
  process: 90,
  machine: 85,
  loss: 100,
};

export default function Dashboard() {
  const modules = MODULES.filter((m) => m.key !== "dashboard");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[19px] font-semibold text-ink-900">Ringkasan Recipe Master Data</h1>
        <p className="mt-1 text-[13.5px] text-ink-500">
          Kondisi kelengkapan master data BR Online — Peralatan, Parameter, Proses, Mesin, dan Loss Tolerance Exception.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <Link
            key={m.key}
            to={m.path}
            className="group flex flex-col gap-4 rounded-xl2 border border-ink-100 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-popover"
          >
            <div className="flex items-center justify-between">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${m.color}17`, color: m.color }}
              >
                <m.icon size={19} />
              </span>
              <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-medium text-ink-500">{m.epic}</span>
            </div>
            <div>
              <p className="text-[15px] font-semibold text-ink-900">{m.label}</p>
              <p className="mt-0.5 text-[13px] text-ink-400">{m.description}</p>
            </div>
            <div className="flex items-center justify-between border-t border-ink-100 pt-3">
              <div>
                <p className="text-[22px] font-semibold text-ink-900">{COUNTS[m.key]}</p>
                <p className="text-[11.5px] text-ink-400">total data</p>
              </div>
              <div className="text-right">
                <p className="flex items-center justify-end gap-1 text-[12.5px] font-medium text-emerald-600">
                  <CheckCircle2 size={13} /> {COMPLETENESS[m.key]}%
                </p>
                <p className="text-[11.5px] text-ink-400">kelengkapan</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[12.5px] font-medium text-brand-600 opacity-0 transition-opacity group-hover:opacity-100">
              Kelola data <ArrowRight size={13} />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-6 rounded-xl2 border border-dashed border-ink-200 bg-white p-5">
        <p className="text-[13.5px] font-medium text-ink-700">Catatan</p>
        <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
          Halaman ini menggunakan data mock (tidak terhubung ke SAP/FRO). Setiap modul memiliki validasi poka-yoke
          sesuai URS — misalnya peralatan/parameter/mesin tidak dapat dihapus apabila sudah tereferensi pada master
          data lain, sejalan dengan gap-analysis pada PRD Recipe Master Data & Batch Control.
        </p>
      </div>
    </div>
  );
}
