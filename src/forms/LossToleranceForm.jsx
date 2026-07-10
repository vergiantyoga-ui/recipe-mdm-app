import { useState } from "react";
import FormField from "../components/ui/FormField";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import { initialMachines } from "../data/machines";

const emptyForm = { materialCode: "", materialName: "", machineGroup: "", toleranceKg: "" };

const machineGroups = [...new Set(initialMachines.map((m) => m.group))];

export default function LossToleranceForm({ initial, onSubmit, onCancel, checkDuplicate }) {
  const [form, setForm] = useState(initial ? { ...initial } : emptyForm);
  const [errors, setErrors] = useState({});

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const next = {};
    if (!form.materialCode.trim()) next.materialCode = "Data [Kode Material] Belum Diisi";
    if (!form.materialName.trim()) next.materialName = "Data [Nama Material] Belum Diisi";
    if (!form.machineGroup) next.machineGroup = "Data [Grup Mesin] Belum Diisi";
    else if (checkDuplicate?.(form.materialCode, form.machineGroup, form.id))
      next.machineGroup = "Gagal Simpan: Data Sudah Tersedia pada Master Data";
    if (form.toleranceKg === "" || Number(form.toleranceKg) < 0) next.toleranceKg = "Data [Toleransi Loss] Belum Diisi";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, toleranceKg: Number(form.toleranceKg) });
  };

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <FormField label="Kode Material" required error={errors.materialCode} htmlFor="lt-code">
          <Input id="lt-code" value={form.materialCode} invalid={!!errors.materialCode} onChange={(e) => set("materialCode", e.target.value)} placeholder="MAT-10021" />
        </FormField>
        <FormField label="Nama Material" required error={errors.materialName} htmlFor="lt-name">
          <Input id="lt-name" value={form.materialName} invalid={!!errors.materialName} onChange={(e) => set("materialName", e.target.value)} placeholder="Beeswax Refined" />
        </FormField>
      </div>

      <FormField label="Grup Mesin" required error={errors.machineGroup} htmlFor="lt-group">
        <Select id="lt-group" value={form.machineGroup} invalid={!!errors.machineGroup} onChange={(e) => set("machineGroup", e.target.value)}>
          <option value="">Pilih grup mesin...</option>
          {machineGroups.map((g) => <option key={g} value={g}>{g}</option>)}
        </Select>
      </FormField>

      <FormField label="Toleransi Loss (kg)" required error={errors.toleranceKg} hint="Gunakan angka desimal dengan titik, tanpa karakter lain." htmlFor="lt-tol">
        <Input id="lt-tol" type="number" min="0" step="0.1" value={form.toleranceKg} invalid={!!errors.toleranceKg} onChange={(e) => set("toleranceKg", e.target.value)} placeholder="0.0" />
      </FormField>

      <div className="mt-auto flex justify-end gap-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Batal</Button>
        <Button type="submit" variant="primary">{initial ? "Simpan Perubahan" : "Simpan Data"}</Button>
      </div>
    </form>
  );
}
