import { useMemo, useState } from "react";
import { Plus, Cog } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import DataTable from "../components/shared/DataTable";
import RowActions from "../components/shared/RowActions";
import DetailDrawer from "../components/shared/DetailDrawer";
import Drawer from "../components/ui/Drawer";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Badge from "../components/ui/Badge";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import MachineForm from "../forms/MachineForm";
import { initialMachines, MACHINE_CATEGORIES } from "../data/machines";
import { initialLossTolerance } from "../data/lossTolerance";
import { initialEquipment } from "../data/equipment";
import { initialParameters } from "../data/parameters";
import { machineGroupReferenceCount } from "../utils/references";
import { nextId } from "../utils/id";
import { useToast } from "../context/ToastContext";
import { getModule } from "../data/modules";

const mod = getModule("machine");

export default function MachinePage() {
  const [items, setItems] = useState(initialMachines);
  const [lossTolerance] = useState(initialLossTolerance);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [drawer, setDrawer] = useState({ open: false, mode: "create", record: null });
  const [detail, setDetail] = useState({ open: false, record: null });
  const [confirm, setConfirm] = useState({ open: false, record: null });

  const toast = useToast();

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items.filter((it) => {
      const matchesSearch = !q || it.name.toLowerCase().includes(q) || it.group.toLowerCase().includes(q) || it.code.toLowerCase().includes(q);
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
      const record = { ...form, id: nextId("MC"), code: `MSN-${nextId("").split("-")[1]}` };
      setItems((prev) => [record, ...prev]);
      toast.success("Mesin disimpan", `${form.name} berhasil ditambahkan ke master data.`);
    } else {
      setItems((prev) => prev.map((it) => (it.id === form.id ? { ...it, ...form } : it)));
      toast.success("Perubahan disimpan", `${form.name} berhasil diperbarui.`);
    }
    closeDrawer();
  };

  const askDelete = (record) => setConfirm({ open: true, record });
  const closeConfirm = () => setConfirm({ open: false, record: null });
  const refCount = confirm.record ? machineGroupReferenceCount(confirm.record.group, lossTolerance) : 0;
  const isBlocked = refCount > 0;

  const handleDelete = () => {
    setItems((prev) => prev.filter((it) => it.id !== confirm.record.id));
    toast.success("Mesin dihapus", `${confirm.record.name} telah dihapus dari master data.`);
    closeConfirm();
  };

  const equipmentName = (id) => initialEquipment.find((e) => e.id === id)?.name || id;
  const paramName = (id) => initialParameters.find((p) => p.id === id)?.name || id;

  return (
    <div>
      <PageHeader
        icon={mod.icon}
        color={mod.color}
        title="Master Data Mesin"
        description={mod.description}
        epic={mod.epic}
        actions={<Button icon={Plus} onClick={openCreate}>Tambah Mesin</Button>}
      />

      <DataTable
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Cari nama mesin, kode, atau grup..."
        emptyTitle="Belum ada mesin"
        emptyDescription="Tambahkan mesin untuk memetakan peralatan dan parameter terkait."
        emptyIcon={Cog}
        filters={
          <div className="w-44">
            <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">Semua Kategori</option>
              {MACHINE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </div>
        }
        columns={[
          { key: "code", header: "Kode", render: (r) => <span className="font-mono text-[12.5px] text-ink-400">{r.code}</span> },
          {
            key: "name",
            header: "Nama Mesin",
            render: (r) => (
              <div>
                <p className="font-medium text-ink-900">{r.name}</p>
                <p className="text-[12px] text-ink-400">{r.group}</p>
              </div>
            ),
          },
          { key: "category", header: "Kategori", render: (r) => <Badge tone={r.category === "Main Machine" ? "brand" : "neutral"}>{r.category}</Badge> },
          { key: "lossBulk", header: "Loss Bulk", render: (r) => <span className="font-mono text-[12.5px] text-ink-600">{r.lossBulk} kg</span> },
          {
            key: "plants",
            header: "Plant",
            render: (r) => <div className="flex gap-1">{r.plants.map((p) => <Badge key={p}>{p}</Badge>)}</div>,
          },
          {
            key: "actions",
            header: "",
            headClassName: "text-right",
            cellClassName: "text-right",
            render: (r) => (
              <RowActions onView={() => setDetail({ open: true, record: r })} onEdit={() => openEdit(r)} onDelete={() => askDelete(r)} />
            ),
          },
        ]}
        data={filtered}
      />

      <Drawer
        open={drawer.open}
        onClose={closeDrawer}
        title={drawer.mode === "create" ? "Tambah Mesin" : "Edit Mesin"}
        subtitle={drawer.mode === "create" ? "Lengkapi detail mesin baru." : drawer.record?.name}
        icon={mod.icon}
        iconColor={mod.color}
      >
        <MachineForm initial={drawer.record} onSubmit={handleSubmit} onCancel={closeDrawer} checkDuplicate={checkDuplicate} />
      </Drawer>

      {detail.record && (
        <DetailDrawer
          open={detail.open}
          onClose={() => setDetail({ open: false, record: null })}
          title={detail.record.name}
          subtitle={detail.record.code}
          icon={mod.icon}
          iconColor={mod.color}
          rows={[
            { label: "Grup Mesin", value: detail.record.group },
            { label: "Kategori", value: detail.record.category },
            { label: "Loss Bulk", value: `${detail.record.lossBulk} kg` },
            { label: "Plant", value: detail.record.plants.join(", ") },
            { label: "Jenis Proses", value: detail.record.jenisProses.join(", ") },
            { label: "Parameter", value: detail.record.parameterIds.map(paramName).join(", ") || "—" },
            { label: "Peralatan", value: detail.record.equipment.length ? detail.record.equipment.map((e) => `${equipmentName(e.equipmentId)} (x${e.qty})`).join(", ") : "—" },
          ]}
        />
      )}

      <ConfirmDialog
        open={confirm.open}
        onClose={closeConfirm}
        onConfirm={handleDelete}
        title={`Hapus "${confirm.record?.name}"?`}
        description="Tindakan ini tidak dapat dibatalkan. Mesin akan dihapus dari master data."
        blocked={isBlocked}
        blockedReason={`Gagal Hapus: Grup Mesin "${confirm.record?.group}" Sudah Tereferensi pada ${refCount} data Loss Tolerance Exception.`}
      />
    </div>
  );
}
