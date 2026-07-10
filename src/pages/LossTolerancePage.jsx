import { useMemo, useState } from "react";
import { Plus, Scale } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import DataTable from "../components/shared/DataTable";
import RowActions from "../components/shared/RowActions";
import DetailDrawer from "../components/shared/DetailDrawer";
import Drawer from "../components/ui/Drawer";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import LossToleranceForm from "../forms/LossToleranceForm";
import { initialLossTolerance } from "../data/lossTolerance";
import { nextId } from "../utils/id";
import { useToast } from "../context/ToastContext";
import { getModule } from "../data/modules";

const mod = getModule("loss");

export default function LossTolerancePage() {
  const [items, setItems] = useState(initialLossTolerance);
  const [search, setSearch] = useState("");

  const [drawer, setDrawer] = useState({ open: false, mode: "create", record: null });
  const [detail, setDetail] = useState({ open: false, record: null });
  const [confirm, setConfirm] = useState({ open: false, record: null });

  const toast = useToast();

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items.filter(
      (it) =>
        !q ||
        it.materialCode.toLowerCase().includes(q) ||
        it.materialName.toLowerCase().includes(q) ||
        it.machineGroup.toLowerCase().includes(q)
    );
  }, [items, search]);

  const openCreate = () => setDrawer({ open: true, mode: "create", record: null });
  const openEdit = (record) => setDrawer({ open: true, mode: "edit", record });
  const closeDrawer = () => setDrawer((d) => ({ ...d, open: false }));

  const checkDuplicate = (materialCode, machineGroup, excludeId) =>
    items.some(
      (it) => it.id !== excludeId && it.materialCode.trim() === materialCode.trim() && it.machineGroup === machineGroup
    );

  const handleSubmit = (form) => {
    if (drawer.mode === "create") {
      const record = { ...form, id: nextId("LT") };
      setItems((prev) => [record, ...prev]);
      toast.success("Loss tolerance disimpan", `${form.materialName} berhasil ditambahkan.`);
    } else {
      setItems((prev) => prev.map((it) => (it.id === form.id ? { ...it, ...form } : it)));
      toast.success("Perubahan disimpan", `${form.materialName} berhasil diperbarui.`);
    }
    closeDrawer();
  };

  const askDelete = (record) => setConfirm({ open: true, record });
  const closeConfirm = () => setConfirm({ open: false, record: null });

  const handleDelete = () => {
    setItems((prev) => prev.filter((it) => it.id !== confirm.record.id));
    toast.success("Data dihapus", `${confirm.record.materialName} telah dihapus dari master data.`);
    closeConfirm();
  };

  return (
    <div>
      <PageHeader
        icon={mod.icon}
        color={mod.color}
        title="Master Data Loss Tolerance Exception"
        description={mod.description}
        epic={mod.epic}
        actions={<Button icon={Plus} onClick={openCreate}>Tambah Exception</Button>}
      />

      <DataTable
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Cari kode/nama material atau grup mesin..."
        emptyTitle="Belum ada data exception"
        emptyDescription="Tambahkan pengecualian toleransi loss untuk material tertentu."
        emptyIcon={Scale}
        columns={[
          { key: "materialCode", header: "Kode Material", render: (r) => <span className="font-mono text-[12.5px] text-ink-500">{r.materialCode}</span> },
          { key: "materialName", header: "Nama Material", render: (r) => <span className="font-medium text-ink-900">{r.materialName}</span> },
          { key: "machineGroup", header: "Grup Mesin", render: (r) => <Badge tone="brand">{r.machineGroup}</Badge> },
          { key: "toleranceKg", header: "Toleransi Loss", render: (r) => <span className="font-mono text-[12.5px] text-ink-600">{r.toleranceKg} kg</span> },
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
        title={drawer.mode === "create" ? "Tambah Loss Tolerance Exception" : "Edit Loss Tolerance Exception"}
        subtitle={drawer.mode === "create" ? "Lengkapi detail exception baru." : drawer.record?.materialName}
        icon={mod.icon}
        iconColor={mod.color}
      >
        <LossToleranceForm initial={drawer.record} onSubmit={handleSubmit} onCancel={closeDrawer} checkDuplicate={checkDuplicate} />
      </Drawer>

      {detail.record && (
        <DetailDrawer
          open={detail.open}
          onClose={() => setDetail({ open: false, record: null })}
          title={detail.record.materialName}
          subtitle={detail.record.materialCode}
          icon={mod.icon}
          iconColor={mod.color}
          rows={[
            { label: "Grup Mesin", value: detail.record.machineGroup },
            { label: "Toleransi Loss", value: `${detail.record.toleranceKg} kg` },
          ]}
        />
      )}

      <ConfirmDialog
        open={confirm.open}
        onClose={closeConfirm}
        onConfirm={handleDelete}
        title={`Hapus data "${confirm.record?.materialName}"?`}
        description="Tindakan ini tidak dapat dibatalkan. Data exception akan dihapus dari master data."
      />
    </div>
  );
}
