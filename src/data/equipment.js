// Mock data — Master Data Peralatan (Epic 1)
export const EQUIPMENT_TYPES = [
  "Tangki",
  "Wadah & Kantong",
  "Alat Ukur",
  "Selang & Fitting",
  "Alat Bantu",
];

export const PLANTS = ["J1", "J2", "J4"];

export const initialEquipment = [
  { id: "EQ-001", code: "PRL-0001", name: "Tangki Maintank 500L", type: "Tangki", plants: ["J1", "J2"], spec: "Kapasitas 500 liter, stainless steel 316, dilengkapi jaket pemanas.", photo: null },
  { id: "EQ-002", code: "PRL-0002", name: "Kantong Bahan Baku 25kg", type: "Wadah & Kantong", plants: ["J1", "J2", "J4"], spec: "Kantong PE food grade, kapasitas 25 kg, sekali pakai.", photo: null },
  { id: "EQ-003", code: "PRL-0003", name: "Timbangan Digital 60kg", type: "Alat Ukur", plants: ["J1"], spec: "Kapasitas 60 kg, akurasi 5 gram, kalibrasi berkala 6 bulan.", photo: null },
  { id: "EQ-004", code: "PRL-0004", name: "Selang Transfer 2 inch", type: "Selang & Fitting", plants: ["J1", "J2"], spec: "Selang food grade tahan suhu hingga 90°C, panjang 5 meter.", photo: null },
  { id: "EQ-005", code: "PRL-0005", name: "Wax Melter Container", type: "Tangki", plants: ["J2"], spec: "Wadah pelelehan wax kapasitas 200 kg, pemanas elektrik.", photo: null },
  { id: "EQ-006", code: "PRL-0006", name: "Hopper Powder 100L", type: "Tangki", plants: ["J1", "J4"], spec: "Corong penampung serbuk, kapasitas 100 liter, anti static.", photo: null },
  { id: "EQ-007", code: "PRL-0007", name: "Sample Cup 50ml", type: "Wadah & Kantong", plants: ["J1", "J2", "J4"], spec: "Wadah sampling untuk cek spesifikasi, kapasitas 50 ml.", photo: null },
  { id: "EQ-008", code: "PRL-0008", name: "Fitting Kupling Cam Lock 2 inch", type: "Selang & Fitting", plants: ["J2", "J4"], spec: "Kupling cam lock aluminium untuk sambungan selang transfer.", photo: null },
  { id: "EQ-009", code: "PRL-0009", name: "Scraper Bulk Stainless", type: "Alat Bantu", plants: ["J1"], spec: "Alat bantu scrape bulk manual, panjang 60 cm, food grade.", photo: null },
  { id: "EQ-010", code: "PRL-0010", name: "Timbangan Lantai 500kg", type: "Alat Ukur", plants: ["J4"], spec: "Kapasitas 500 kg, platform 1x1 meter, indikator digital.", photo: null },
];
