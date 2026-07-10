import { useState } from "react";
import { Plus, X } from "lucide-react";
import FormField from "../components/ui/FormField";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import MultiSelectChips from "../components/ui/MultiSelectChips";
import CheckList from "../components/ui/CheckList";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { PLANTS } from "../data/equipment";
import { JENIS_PROSES } from "../data/processes";
import { MACHINE_CATEGORIES } from "../data/machines";
import { initialParameters } from "../data/parameters";
import { initialEquipment } from "../data/equipment";

const emptyForm = {
  name: "", group: "", lossBulk: "", plants: [], jenisProses: [], category: "Main Machine", parameterIds: [], equipment: [],
};

export default function MachineForm({ initial, onSubmit, onCancel, checkDuplicate }) {
  const [form, setForm] = useState(initial ? { ...initial, equipment: initial.equipment.map((e) => ({ ...e })) } : emptyForm);
  const [errors, setErrors] = useState({});

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const addEquipmentRow = () => set("equipment", [...form.equipment, { equipmentId: "", qty: 1 }]);
  const updateEquipmentRow = (i, key, value) => {
    const rows = [...form.equipment];
    rows[i] = { ...rows[i], [key]: value };
    set("equipment", rows);
  };
  const removeEquipmentRow = (i) => set("equipment", form.equipment.filter((_, idx) => idx !== i));

  const usedEquipmentIds = form.equipment.map((e) => e.equipmentId);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Data [Nama Mesin] Belum Diisi";
    else if (checkDuplicate?.(form.name, form.id)) next.name = "Gagal Simpan: Data Sudah Tersedia pada Master Data";
    if (!form.group.trim()) next.group = "Data [Grup Mesin] Belum Diisi";
    if (form.lossBulk === "" || Number(form.lossBulk) < 0) next.lossBulk = "Data [Loss Bulk] Belum Diisi";
    if (form.plants.length === 0) next.plants = "Pilih minimal satu Plant";
    if (form.jenisProses.length === 0) next.jenisProses = "Pilih minimal satu Jenis Proses";
    if (form.parameterIds.length === 0) next.parameterIds = "Parameter wajib dipilih minimal satu";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, lossBulk: Number(form.lossBulk), equipment: form.equipment.filter((r) => r.equipmentId) });
  };

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
      <FormField label="Nama Mesin" required error={errors.name} htmlFor="mc-name">
        <Input id="mc-name" value={form.name} invalid={!!errors.name} onChange={(e) => set("name", e.target.value)} placeholder="Contoh: Mixer Utama Line 1" />
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Grup Mesin" required error={errors.group} htmlFor="mc-group">
          <Input id="mc-group" value={form.group} invalid={!!errors.group} onChange={(e) => set("group", e.target.value)} placeholder="Contoh: Mixer A" />
        </FormField>
        <FormField label="Loss Bulk (kg)" required error={errors.lossBulk} htmlFor="mc-loss">
          <Input id="mc-loss" type="number" min="0" step="0.1" value={form.lossBulk} invalid={!!errors.lossBulk} onChange={(e) => set("lossBulk", e.target.value)} placeholder="0.0" />
        </FormField>
      </div>

      <FormField label="Kategori">
        <MultiSelectChips options={MACHINE_CATEGORIES} value={[form.category]} onChange={(v) => set("category", v[v.length - 1] || "Main Machine")} colorClass="ink" />
      </FormField>

      <FormField label="Plant" required error={errors.plants}>
        <MultiSelectChips options={PLANTS} value={form.plants} onChange={(v) => set("plants", v)} />
      </FormField>

      <FormField label="Jenis Proses" required error={errors.jenisProses}>
        <MultiSelectChips options={JENIS_PROSES} value={form.jenisProses} onChange={(v) => set("jenisProses", v)} />
      </FormField>

      <FormField label="Daftar Parameter" required error={errors.parameterIds} hint="Parameter yang dipetakan pada mesin ini.">
        <CheckList options={initialParameters} value={form.parameterIds} onChange={(v) => set("parameterIds", v)} />
      </FormField>

      <FormField label="Peralatan & Quantity" hint="Peralatan default yang muncul saat Auto Preset dipakai.">
        <div className="flex flex-col gap-2">
          {form.equipment.map((row, i) => (
            <div key={i} className="flex items-center gap-2">
              <Select
                value={row.equipmentId}
                onChange={(e) => updateEquipmentRow(i, "equipmentId", e.target.value)}
                className="flex-1"
              >
                <option value="">Pilih peralatan...</option>
                {initialEquipment
                  .filter((eq) => eq.id === row.equipmentId || !usedEquipmentIds.includes(eq.id))
                  .map((eq) => <option key={eq.id} value={eq.id}>{eq.name}</option>)}
              </Select>
              <Input
                type="number"
                min="1"
                value={row.qty}
                onChange={(e) => updateEquipmentRow(i, "qty", Number(e.target.value))}
                className="w-20"
              />
              <button type="button" onClick={() => removeEquipmentRow(i)} aria-label="Hapus" className="shrink-0 rounded-md p-2 text-ink-400 hover:bg-red-50 hover:text-red-600">
                <X size={15} />
              </button>
            </div>
          ))}
          <button type="button" onClick={addEquipmentRow} className="flex items-center gap-1.5 self-start rounded-lg px-2 py-1.5 text-[13px] font-medium text-brand-600 hover:bg-brand-50">
            <Plus size={14} /> Tambah peralatan
          </button>
        </div>
      </FormField>

      <div className="mt-auto flex justify-end gap-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Batal</Button>
        <Button type="submit" variant="primary">{initial ? "Simpan Perubahan" : "Simpan Mesin"}</Button>
      </div>
    </form>
  );
}
