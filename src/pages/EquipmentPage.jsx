import { useMemo, useState } from "react";
import { Plus, Wrench } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import DataTable from "../components/shared/DataTable";
import RowActions from "../components/shared/RowActions";
import DetailDrawer from "../components/shared/DetailDrawer";
import Drawer from "../components/ui/Drawer";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Badge from "../components/ui/Badge";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import EquipmentForm from "../forms/EquipmentForm";
import { initialEquipment, EQUIPMENT_TYPES, PLANTS } from "../data/equipment";
import { initialMachines } from "../data/machines";
import { equipmentReferenceCount } from "../utils/references";
import { nextId } from "../utils/id";
import { useToast } from "../context/ToastContext";
import { getModule } from "../data/modules";

const mod = getModule("equipment");

export default function EquipmentPage() {
  const [items, setItems] = useState(initialEquipment);
  const [machines] = useState(initialMachines);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [plantFilter, setPlantFilter] = useState("");

  const [drawer, setDrawer] = useState({ open: false, mode: "create", record: null });
  const [detail, setDetail] = useState({ open: false, record: null });
  const [confirm, setConfirm] = useState({ open: false, record: null });

  const toast = useToast();

  const filtered = useMemo(() => {
    return items.filter((it) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        it.name.toLowerCase().includes(q) ||
        it.code.toLowerCase().includes(q) ||
        it.type.toLowerCase().includes(q) ||
        it.spec.toLowerCase().includes(q);
      const matchesType = !typeFilter || it.type === typeFilter;
      const matchesPlant = !plantFilter || it.plants.includes(plantFilter);
      return matchesSearch && matchesType && matchesPlant;
    });
  }, [items, search, typeFilter, plantFilter]);

  const openCreate = () => setDrawer({ open: true, mode: "create", record: null });
  const openEdit = (record) => setDrawer({ open: true, mode: "edit", record });
  const closeDrawer = () => setDrawer((d) => ({ ...d, open: false }));

  const checkDuplicate = (name, excludeId) =>
    items.some((it) => it.id !== excludeId && it.name.trim().toLowerCase() === name.trim().toLowerCase());

  const handleSubmit = (form) => {
    if (drawer.mode === "create") {
      const record = { ...form, id: nextId("EQ"), code: `PRL-${nextId("").split("-")[1]}` };
      setItems((prev) => [record, ...prev]);
      toast.success("Peralatan disimpan", `${form.name} berhasil ditambahkan ke master data.`);
    } else {
      setItems((prev) => prev.map((it) => (it.id === form.id ? { ...it, ...form } : it)));
      toast.success("Perubahan disimpan", `${form.name} berhasil diperbarui.`);
    }
    closeDrawer();
  };

  const askDelete = (record) => setConfirm({ open: true, record });
  const closeConfirm = () => setConfirm({ open: false, record: null });

  const confirmRefCount = confirm.record ? equipmentReferenceCount(confirm.record.id, machines) : 0;
  const isBlocked = confirmRefCount > 0;

  const handleDelete = () => {
    setItems((prev) => prev.filter((it) => it.id !== confirm.record.id));
    toast.success("Peralatan dihapus", `${confirm.record.name} telah dihapus dari master data.`);
    closeConfirm();
  };

  return (
    <div>
      <PageHeader
        icon={mod.icon}
        color={mod.color}
        title="Master Data Peralatan"
        description={mod.description}
        epic={mod.epic}
        actions={
          <Button icon={Plus} onClick={openCreate}>
            Tambah Peralatan
          </Button>
        }
      />

      <DataTable
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Cari nama, kode, atau spesifikasi..."
        emptyTitle="Belum ada peralatan"
        emptyDescription="Tambahkan peralatan pertama untuk mulai menyusun master data."
        emptyIcon={Wrench}
        filters={
          <div className="flex gap-2">
            <div className="w-40">
              <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                <option value="">Semua Tipe</option>
                {EQUIPMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </Select>
            </div>
            <div className="w-32">
              <Select value={plantFilter} onChange={(e) => setPlantFilter(e.target.value)}>
                <option value="">Semua Plant</option>
                {PLANTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </Select>
            </div>
          </div>
        }
        columns={[
          { key: "code", header: "Kode", render: (r) => <span className="font-mono text-[12.5px] text-ink-400">{r.code}</span> },
          { key: "name", header: "Nama Peralatan", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
          { key: "type", header: "Tipe", render: (r) => <Badge tone="brand">{r.type}</Badge> },
          {
            key: "plants",
            header: "Plant",
            render: (r) => (
              <div className="flex gap-1">
                {r.plants.map((p) => <Badge key={p}>{p}</Badge>)}
              </div>
            ),
          },
          {
            key: "ref",
            header: "Terpakai",
            render: (r) => {
              const c = equipmentReferenceCount(r.id, machines);
              return c > 0 ? <Badge tone="warning">{c} mesin</Badge> : <span className="text-ink-300">—</span>;
            },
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
        title={drawer.mode === "create" ? "Tambah Peralatan" : "Edit Peralatan"}
        subtitle={drawer.mode === "create" ? "Lengkapi detail peralatan baru." : drawer.record?.name}
        icon={mod.icon}
        iconColor={mod.color}
      >
        <EquipmentForm
          initial={drawer.record}
          onSubmit={handleSubmit}
          onCancel={closeDrawer}
          checkDuplicate={checkDuplicate}
        />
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
            { label: "Tipe", value: detail.record.type },
            { label: "Plant", value: detail.record.plants.join(", ") },
            { label: "Spesifikasi", value: detail.record.spec },
            { label: "Foto", value: detail.record.photo?.name || "Tidak ada" },
            { label: "Digunakan pada", value: `${equipmentReferenceCount(detail.record.id, machines)} mesin` },
          ]}
        />
      )}

      <ConfirmDialog
        open={confirm.open}
        onClose={closeConfirm}
        onConfirm={handleDelete}
        title={`Hapus "${confirm.record?.name}"?`}
        description="Tindakan ini tidak dapat dibatalkan. Peralatan akan dihapus dari master data."
        blocked={isBlocked}
        blockedReason={`Gagal Hapus: Peralatan Sudah Tereferensi pada ${confirmRefCount} mesin. Lepaskan referensi pada Master Data Mesin terlebih dahulu.`}
      />
    </div>
  );
}
