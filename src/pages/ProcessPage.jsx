import { useMemo, useState } from "react";
import { Plus, ListTree, Cog, Hand } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import DataTable from "../components/shared/DataTable";
import RowActions from "../components/shared/RowActions";
import DetailDrawer from "../components/shared/DetailDrawer";
import Drawer from "../components/ui/Drawer";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Badge from "../components/ui/Badge";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import ProcessForm from "../forms/ProcessForm";
import { initialProcesses, CATEGORIES } from "../data/processes";
import { initialParameters } from "../data/parameters";
import { processReferenceCount } from "../utils/references";
import { nextId } from "../utils/id";
import { useToast } from "../context/ToastContext";
import { getModule } from "../data/modules";

const mod = getModule("process");

export default function ProcessPage() {
  const [items, setItems] = useState(initialProcesses);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [drawer, setDrawer] = useState({ open: false, mode: "create", record: null });
  const [detail, setDetail] = useState({ open: false, record: null });
  const [confirm, setConfirm] = useState({ open: false, record: null });

  const toast = useToast();

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items.filter((it) => {
      const matchesSearch = !q || it.name.toLowerCase().includes(q) || it.category.toLowerCase().includes(q);
      const matchesCategory = !categoryFilter || it.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [items, search, categoryFilter]);

  const openCreate = () => setDrawer({ open: true, mode: "create", record: null });
  const openEdit = (record) => setDrawer({ open: true, mode: "edit", record });
  const closeDrawer = () => setDrawer((d) => ({ ...d, open: false }));

  const checkDuplicate = (name, excludeId) =>
    items.some((it) => it.id !== excludeId && it.name.trim().toLowerCase() === name.trim().toLowerCase());

  const handleSubmit = (form) => {
    if (drawer.mode === "create") {
      const record = { ...form, id: nextId("PRC"), isDefault: false, usedInBR: 0 };
      setItems((prev) => [record, ...prev]);
      toast.success("Instruksi disimpan", `${form.name} berhasil ditambahkan ke library proses.`);
    } else {
      setItems((prev) => prev.map((it) => (it.id === form.id ? { ...it, ...form } : it)));
      toast.success("Perubahan disimpan", `${form.name} berhasil diperbarui.`);
    }
    closeDrawer();
  };

  const askDelete = (record) => setConfirm({ open: true, record });
  const closeConfirm = () => setConfirm({ open: false, record: null });
  const refCount = confirm.record ? processReferenceCount(confirm.record) : 0;
  const isBlocked = confirm.record ? confirm.record.isDefault || refCount > 0 : false;

  const handleDelete = () => {
    setItems((prev) => prev.filter((it) => it.id !== confirm.record.id));
    toast.success("Instruksi dihapus", `${confirm.record.name} telah dihapus dari master data.`);
    closeConfirm();
  };

  const paramName = (id) => initialParameters.find((p) => p.id === id)?.name || id;

  return (
    <div>
      <PageHeader
        icon={mod.icon}
        color={mod.color}
        title="Master Data Proses"
        description={mod.description}
        epic={mod.epic}
        actions={<Button icon={Plus} onClick={openCreate}>Tambah Instruksi</Button>}
      />

      <DataTable
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Cari prosedur kerja atau kategori..."
        emptyTitle="Belum ada instruksi"
        emptyDescription="Tambahkan instruksi standar untuk digunakan saat menyusun BR Olah."
        emptyIcon={ListTree}
        filters={
          <div className="w-48">
            <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">Semua Kategori</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </div>
        }
        columns={[
          {
            key: "name",
            header: "Prosedur Kerja",
            render: (r) => (
              <div className="flex items-center gap-2">
                <span className="font-medium text-ink-900">{r.name}</span>
                {r.isDefault && <Badge tone="warning">Default</Badge>}
              </div>
            ),
          },
          { key: "category", header: "Kategori", render: (r) => <Badge tone="brand">{r.category}</Badge> },
          {
            key: "automation",
            header: "Automation",
            render: (r) => (
              <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-600">
                {r.automation === "Mesin" ? <Cog size={13} className="text-emerald-600" /> : <Hand size={13} className="text-ink-400" />}
                {r.automation}
              </span>
            ),
          },
          {
            key: "jenisProses",
            header: "Jenis Proses",
            render: (r) => (
              <div className="flex flex-wrap gap-1">
                {r.jenisProses.map((j) => <Badge key={j}>{j}</Badge>)}
              </div>
            ),
          },
          {
            key: "ref",
            header: "Terpakai di BR",
            render: (r) => (r.usedInBR > 0 ? <Badge tone="warning">{r.usedInBR}x</Badge> : <span className="text-ink-300">—</span>),
          },
          {
            key: "actions",
            header: "",
            headClassName: "text-right",
            cellClassName: "text-right",
            render: (r) => (
              <RowActions
                onView={() => setDetail({ open: true, record: r })}
                onEdit={() => openEdit(r)}
                onDelete={() => askDelete(r)}
              />
            ),
          },
        ]}
        data={filtered}
      />

      <Drawer
        open={drawer.open}
        onClose={closeDrawer}
        title={drawer.mode === "create" ? "Tambah Instruksi" : "Edit Instruksi"}
        subtitle={drawer.mode === "create" ? "Lengkapi detail instruksi baru." : drawer.record?.name}
        icon={mod.icon}
        iconColor={mod.color}
      >
        <ProcessForm initial={drawer.record} onSubmit={handleSubmit} onCancel={closeDrawer} checkDuplicate={checkDuplicate} />
      </Drawer>

      {detail.record && (
        <DetailDrawer
          open={detail.open}
          onClose={() => setDetail({ open: false, record: null })}
          title={detail.record.name}
          subtitle="Detail Instruksi"
          icon={mod.icon}
          iconColor={mod.color}
          rows={[
            { label: "Kategori", value: detail.record.category },
            { label: "Jenis Proses", value: detail.record.jenisProses.join(", ") },
            { label: "Input Hasil", value: detail.record.inputHasil },
            { label: "Automation", value: detail.record.automation },
            { label: "Parameter", value: detail.record.parameterIds.length ? detail.record.parameterIds.map(paramName).join(", ") : "—" },
            { label: "Terpakai di BR", value: `${detail.record.usedInBR} dokumen` },
          ]}
        />
      )}

      <ConfirmDialog
        open={confirm.open}
        onClose={closeConfirm}
        onConfirm={handleDelete}
        title={`Hapus "${confirm.record?.name}"?`}
        description="Tindakan ini tidak dapat dibatalkan. Instruksi akan dihapus dari library proses."
        blocked={isBlocked}
        blockedReason={
          confirm.record?.isDefault
            ? "Gagal Hapus: Prosedur Default tidak dapat dihapus baik sudah tereferensi maupun belum."
            : `Gagal Hapus: Parameter Sudah Tereferensi pada ${refCount} dokumen BR Olah.`
        }
      />
    </div>
  );
}
