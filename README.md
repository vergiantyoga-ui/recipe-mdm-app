# Recipe MDM — BR Online (Master Data Screens)

Front-end untuk modul **Recipe Master Data** (Epic 1–5) dari PRD *Recipe Master Data & Batch Control — BR Online*. Dibangun dengan **React + Vite + Tailwind CSS**, seluruh data adalah **mock data** (tidak ada koneksi backend/SAP/FRO).

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```

## Modul yang tersedia

| Modul | Route | Epic |
|---|---|---|
| Ringkasan | `/` | — |
| Master Data Peralatan | `/master/peralatan` | Epic 1 |
| Master Data Parameter | `/master/parameter` | Epic 2 |
| Master Data Proses / Instruksi | `/master/proses` | Epic 3 |
| Master Data Mesin | `/master/mesin` | Epic 4 |
| Master Data Loss Tolerance Exception | `/master/loss-tolerance` | Epic 5 |

## Fitur per modul

- List data dengan search, filter, dan pagination (`DataTable`).
- Tambah / Edit lewat panel slide-over (`Drawer`) dengan validasi form.
- Lihat detail lewat panel read-only (`DetailDrawer`).
- Hapus data dengan dialog konfirmasi (`ConfirmDialog`), termasuk **poka-yoke guard**: data yang sudah direferensikan oleh master data lain (mis. Peralatan yang dipakai Mesin) tidak dapat dihapus, sejalan dengan URS.
- Notifikasi sukses/gagal (toast) di kanan bawah.
- Responsive: sidebar berubah jadi drawer di layar mobile, tabel dapat di-scroll horizontal.
- Aksesibilitas: focus ring terlihat jelas, label terhubung ke input, `aria-label` pada tombol ikon, `prefers-reduced-motion` dihormati.

## Struktur folder

```
src/
  components/
    ui/         → primitives (Button, Input, Select, Drawer, ConfirmDialog, dst.)
    layout/     → Sidebar, Topbar, AppLayout
    shared/     → PageHeader, DataTable, RowActions, DetailDrawer
  data/         → mock data per modul + registry modul (data/modules.js)
  forms/        → form Tambah/Edit per modul
  pages/        → halaman per modul + Dashboard
  context/      → ToastContext (notifikasi)
  utils/        → id generator, reference-guard checks
```

## Menambah modul baru

1. Tambahkan entri ke `src/data/modules.js` (ikon, warna, path, epic).
2. Buat mock data di `src/data/<modul>.js`.
3. Buat form di `src/forms/<Modul>Form.jsx` mengikuti pola form yang sudah ada.
4. Buat halaman di `src/pages/<Modul>Page.jsx` mengikuti pola `EquipmentPage.jsx`.
5. Daftarkan route di `src/App.jsx`.

## Catatan

Proyek ini adalah lapisan front-end saja (UI/UX + interaksi), tanpa integrasi backend. Semua perubahan data hanya tersimpan di state React selama sesi berjalan (refresh halaman akan mengembalikan ke data awal).
