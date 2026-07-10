import { useMemo, useState } from "react";
import { Plus, SlidersHorizontal } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import DataTable from "../components/shared/DataTable";
import RowActions from "../components/shared/RowActions";
import DetailDrawer from "../components/shared/DetailDrawer";
import Drawer from "../components/ui/Drawer";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ParameterForm from "../forms/ParameterForm";
import { initialParameters } from "../data/parameters";
import { initialMachines } from "../data/machines";
import { initialProcesses } from "../data/processes";
import { parameterReferenceCount } from "../utils/references";
import { nextId } from "../utils/id";
import { useToast } from "../context/ToastContext";
import { getModule } from "../data/modules";

const mod = getModule("parameter");

export default function ParameterPage() {
  const [items, setItems] = useState(initialParameters);
  const [machines] = useState(initialMachines);
  const [processes] = useState(initialProcesses);
  const [search, setSearch] = useState("");

  const [drawer, setDrawer] = useState({ open: false, mode: "create", record: null });
  const [detail, setDetail] = useState({ open: false, record: null });
  const [confirm, setConfirm] = useState({ open: false, record: null });

  const toast = useToast();

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items.filter(
      (it) => !q || it.name.toLowerCase().includes(q) || it.units.join(",").toLowerCase().includes(q)
    );
  }, [items, search]);

  const openCreate = () => setDrawer({ open: true, mode: "create", record: null });
  const openEdit = (record) => setDrawer({ open: true, mode: "edit", record });
  const closeDrawer = () => setDrawer((d) => ({ ...d, open: false }));

  const checkDuplicate = (name, excludeId) =>
    items.some((it) => it.id !== excludeId && it.name.trim().toLowerCase() === name.trim().toLowerCase());

  const handleSubmit = (form) => {
    if (drawer.mode === "create") {
      const record = { ...form, id: nextId("PAR") };
      setItems((prev) => [record, ...prev]);
      toast.success("Parameter disimpan", `${form.name} berhasil ditambahkan ke master data.`);
    } else {
      setItems((prev) => prev.map((it) => (it.id === form.id ? { ...it, ...form } : it)));
      toast.success("Perubahan disimpan", `${form.name} berhasil diperbarui.`);
    }
    closeDrawer();
  };

  const askDelete = (record) => setConfirm({ open: true, record });
  const closeConfirm = () => setConfirm({ open: false, record: null });
  const confirmRefCount = confirm.record ? parameterReferenceCount(confirm.record.id, machines, processes) : 0;
  const isBlocked = confirmRefCount > 0;

  const handleDelete = () => {
    setItems((prev) => prev.filter((it) => it.id !== confirm.record.id));
    toast.success("Parameter dihapus", `${confirm.record.name} telah dihapus dari master data.`);
    closeConfirm();
  };

  return (
    <div>
      <PageHeader
        icon={mod.icon}
        color={mod.color}
        title="Master Data Parameter"
        description={mod.description}
        epic={mod.epic}
        actions={<Button icon={Plus} onClick={openCreate}>Tambah Parameter</Button>}
      />

      <DataTable
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Cari nama parameter atau satuan..."
        emptyTitle="Belum ada parameter"
        emptyDescription="Tambahkan parameter pertama untuk digunakan pada Master Data Proses & Mesin."
        emptyIcon={SlidersHorizontal}
        columns={[
          { key: "name", header: "Parameter", render: (r) => <span className="font-medium text-ink-900">{r.name}</span> },
          {
            key: "units",
            header: "Satuan",
            render: (r) => (
              <div className="flex flex-wrap gap-1">
                {r.units.map((u) => <Badge key={u} tone="brand">{u}</Badge>)}
              </div>
            ),
          },
          {
            key: "ref",
            header: "Terpakai",
            render: (r) => {
              const c = parameterReferenceCount(r.id, machines, processes);
              return c > 0 ? <Badge tone="warning">{c} referensi</Badge> : <span className="text-ink-300">—</span>;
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
        title={drawer.mode === "create" ? "Tambah Parameter" : "Edit Parameter"}
        subtitle={drawer.mode === "create" ? "Lengkapi detail parameter baru." : drawer.record?.name}
        icon={mod.icon}
        iconColor={mod.color}
      >
        <ParameterForm initial={drawer.record} onSubmit={handleSubmit} onCancel={closeDrawer} checkDuplicate={checkDuplicate} />
      </Drawer>

      {detail.record && (
        <DetailDrawer
          open={detail.open}
          onClose={() => setDetail({ open: false, record: null })}
          title={detail.record.name}
          subtitle="Detail Parameter"
          icon={mod.icon}
          iconColor={mod.color}
          rows={[
            { label: "Satuan", value: detail.record.units.join(", ") },
            { label: "Digunakan pada", value: `${parameterReferenceCount(detail.record.id, machines, processes)} referensi (mesin/proses)` },
          ]}
        />
      )}

      <ConfirmDialog
        open={confirm.open}
        onClose={closeConfirm}
        onConfirm={handleDelete}
        title={`Hapus "${confirm.record?.name}"?`}
        description="Tindakan ini tidak dapat dibatalkan. Parameter akan dihapus dari master data."
        blocked={isBlocked}
        blockedReason={`Gagal Hapus: Parameter Sudah Tereferensi pada ${confirmRefCount} mesin/proses. Lepaskan referensi terlebih dahulu.`}
      />
    </div>
  );
}
