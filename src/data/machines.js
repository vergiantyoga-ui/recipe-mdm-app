// Mock data — Master Data Mesin (Epic 4)
export const MACHINE_CATEGORIES = ["Main Machine", "Supporting Tools"];

export const initialMachines = [
  {
    id: "MC-001", code: "MSN-0001", name: "Mixer Utama Line 1", group: "Mixer A",
    lossBulk: 1.2, plants: ["J1"], jenisProses: ["Mixing"], category: "Main Machine",
    parameterIds: ["PAR-001", "PAR-002", "PAR-003"],
    equipment: [{ equipmentId: "EQ-001", qty: 1 }, { equipmentId: "EQ-004", qty: 2 }],
  },
  {
    id: "MC-002", code: "MSN-0002", name: "Wax Melter Line 2", group: "Melter A",
    lossBulk: 0.8, plants: ["J2"], jenisProses: ["Premix"], category: "Main Machine",
    parameterIds: ["PAR-001", "PAR-003"],
    equipment: [{ equipmentId: "EQ-005", qty: 1 }],
  },
  {
    id: "MC-003", code: "MSN-0003", name: "Milling Machine A", group: "Milling A",
    lossBulk: 1.5, plants: ["J1", "J4"], jenisProses: ["Milling"], category: "Main Machine",
    parameterIds: ["PAR-002"],
    equipment: [{ equipmentId: "EQ-006", qty: 1 }],
  },
  {
    id: "MC-004", code: "MSN-0004", name: "Grinder Line 3", group: "Grinder A",
    lossBulk: 2.0, plants: ["J4"], jenisProses: ["Grinding"], category: "Main Machine",
    parameterIds: ["PAR-002", "PAR-006"],
    equipment: [],
  },
  {
    id: "MC-005", code: "MSN-0005", name: "Timbangan Bahan Baku J1", group: "Timbang A",
    lossBulk: 0.1, plants: ["J1"], jenisProses: ["Premix"], category: "Supporting Tools",
    parameterIds: ["PAR-005"],
    equipment: [{ equipmentId: "EQ-003", qty: 1 }],
  },
  {
    id: "MC-006", code: "MSN-0006", name: "Homogenizer Line 1", group: "Mixer A",
    lossBulk: 0.5, plants: ["J1"], jenisProses: ["Mixing"], category: "Supporting Tools",
    parameterIds: ["PAR-008"],
    equipment: [],
  },
  {
    id: "MC-007", code: "MSN-0007", name: "Mixer Line 4", group: "Mixer B",
    lossBulk: 1.0, plants: ["J2", "J4"], jenisProses: ["Mixing"], category: "Main Machine",
    parameterIds: ["PAR-001", "PAR-002"],
    equipment: [{ equipmentId: "EQ-002", qty: 4 }],
  },
  {
    id: "MC-008", code: "MSN-0008", name: "Timbangan Lantai J4", group: "Timbang B",
    lossBulk: 0.2, plants: ["J4"], jenisProses: ["Premix"], category: "Supporting Tools",
    parameterIds: ["PAR-005"],
    equipment: [{ equipmentId: "EQ-010", qty: 1 }],
  },
];
