import { Wrench, SlidersHorizontal, ListTree, Cog, Scale, LayoutGrid } from "lucide-react";

// Shared registry for module identity — one source of truth for
// sidebar nav, page headers, and badge colors across all master data screens.
export const MODULES = [
  {
    key: "dashboard",
    path: "/",
    label: "Ringkasan",
    icon: LayoutGrid,
    color: "#5B62E8",
    epic: null,
  },
  {
    key: "equipment",
    path: "/master/peralatan",
    label: "Peralatan",
    description: "Master data alat & wadah yang dipakai dalam BR Olah",
    icon: Wrench,
    color: "#3B6FE0",
    epic: "Epic 1",
  },
  {
    key: "parameter",
    path: "/master/parameter",
    label: "Parameter",
    description: "Master data parameter proses beserta satuannya",
    icon: SlidersHorizontal,
    color: "#8B5CF6",
    epic: "Epic 2",
  },
  {
    key: "process",
    path: "/master/proses",
    label: "Proses / Instruksi",
    description: "Library instruksi standar untuk menyusun BR Olah",
    icon: ListTree,
    color: "#D97706",
    epic: "Epic 3",
  },
  {
    key: "machine",
    path: "/master/mesin",
    label: "Mesin",
    description: "Mapping mesin, peralatan, dan parameter terkait",
    icon: Cog,
    color: "#0F9D78",
    epic: "Epic 4",
  },
  {
    key: "loss",
    path: "/master/loss-tolerance",
    label: "Loss Tolerance",
    description: "Pengecualian toleransi loss per material",
    icon: Scale,
    color: "#E1487E",
    epic: "Epic 5",
  },
];

export const getModule = (key) => MODULES.find((m) => m.key === key);
