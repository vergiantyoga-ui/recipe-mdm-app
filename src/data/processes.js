// Mock data — Master Data Process / Instruksi (Epic 3)
export const CATEGORIES = ["Bahan Baku", "Parameter / Kualitas", "Mixing", "Kebersihan", "Umum"];
export const JENIS_PROSES = ["Premix", "Mixing", "Milling", "Grinding"];
export const INPUT_HASIL_OPTIONS = ["OK / NOT OK", "YA / TIDAK", "-"];
export const AUTOMATION_OPTIONS = ["Mesin", "Manual"];

export const initialProcesses = [
  { id: "PRC-001", name: "Cek Kebersihan Ruangan & Alat", category: "Kebersihan", inputHasil: "OK / NOT OK", automation: "Manual", jenisProses: ["Premix", "Mixing", "Milling", "Grinding"], parameterIds: [], isDefault: true, usedInBR: 12 },
  { id: "PRC-002", name: "Jaminan Halal", category: "Kebersihan", inputHasil: "OK / NOT OK", automation: "Manual", jenisProses: ["Premix", "Mixing", "Milling", "Grinding"], parameterIds: [], isDefault: true, usedInBR: 12 },
  { id: "PRC-003", name: "Masuk Bahan Baku", category: "Bahan Baku", inputHasil: "-", automation: "Manual", jenisProses: ["Premix"], parameterIds: [], isDefault: true, usedInBR: 9 },
  { id: "PRC-004", name: "Cek Spesifikasi Bahan Baku", category: "Parameter / Kualitas", inputHasil: "OK / NOT OK", automation: "Manual", jenisProses: ["Premix"], parameterIds: ["PAR-007"], isDefault: true, usedInBR: 9 },
  { id: "PRC-005", name: "Mixing Auto", category: "Mixing", inputHasil: "-", automation: "Mesin", jenisProses: ["Mixing"], parameterIds: ["PAR-001", "PAR-002", "PAR-003"], isDefault: true, usedInBR: 7 },
  { id: "PRC-006", name: "Mixing Manual", category: "Mixing", inputHasil: "-", automation: "Manual", jenisProses: ["Mixing"], parameterIds: ["PAR-003"], isDefault: true, usedInBR: 3 },
  { id: "PRC-007", name: "Pelelehan Wax", category: "Umum", inputHasil: "-", automation: "Mesin", jenisProses: ["Premix"], parameterIds: ["PAR-001", "PAR-003"], isDefault: false, usedInBR: 4 },
  { id: "PRC-008", name: "Grinding Bulk", category: "Umum", inputHasil: "-", automation: "Mesin", jenisProses: ["Grinding"], parameterIds: ["PAR-002", "PAR-006"], isDefault: false, usedInBR: 2 },
  { id: "PRC-009", name: "Milling Powder", category: "Umum", inputHasil: "-", automation: "Mesin", jenisProses: ["Milling"], parameterIds: ["PAR-002"], isDefault: false, usedInBR: 0 },
  { id: "PRC-010", name: "Cek pH Larutan", category: "Parameter / Kualitas", inputHasil: "OK / NOT OK", automation: "Manual", jenisProses: ["Mixing"], parameterIds: ["PAR-007"], isDefault: false, usedInBR: 0 },
];
