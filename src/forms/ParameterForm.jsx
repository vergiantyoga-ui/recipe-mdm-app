import { useState } from "react";
import { Plus, X } from "lucide-react";
import FormField from "../components/ui/FormField";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const emptyForm = { name: "", units: [""] };

export default function ParameterForm({ initial, onSubmit, onCancel, checkDuplicate }) {
  const [form, setForm] = useState(initial ? { ...initial, units: [...initial.units] } : emptyForm);
  const [errors, setErrors] = useState({});

  const setUnit = (i, value) => {
    const units = [...form.units];
    units[i] = value;
    setForm((f) => ({ ...f, units }));
  };
  const addUnit = () => setForm((f) => ({ ...f, units: [...f.units, ""] }));
  const removeUnit = (i) => setForm((f) => ({ ...f, units: f.units.filter((_, idx) => idx !== i) }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Data [Parameter] Belum Diisi";
    else if (checkDuplicate?.(form.name, form.id)) next.name = "Gagal Simpan: Data Sudah Tersedia pada Master Data";
    const cleanUnits = form.units.map((u) => u.trim()).filter(Boolean);
    if (cleanUnits.length === 0) next.units = "Data [Satuan] Belum Diisi";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, units: form.units.map((u) => u.trim()).filter(Boolean) });
  };

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
      <FormField label="Nama Parameter" required error={errors.name} htmlFor="par-name">
        <Input
          id="par-name"
          value={form.name}
          invalid={!!errors.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Contoh: Suhu, Kecepatan Mixer"
        />
      </FormField>

      <FormField label="Satuan" required error={errors.units} hint="Dapat menambahkan lebih dari satu satuan.">
        <div className="flex flex-col gap-2">
          {form.units.map((u, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                value={u}
                onChange={(e) => setUnit(i, e.target.value)}
                placeholder="Contoh: °C, rpm, kg"
              />
              {form.units.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeUnit(i)}
                  aria-label="Hapus satuan"
                  className="shrink-0 rounded-md p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addUnit}
            className="flex items-center gap-1.5 self-start rounded-lg px-2 py-1.5 text-[13px] font-medium text-brand-600 hover:bg-brand-50"
          >
            <Plus size={14} /> Tambah satuan
          </button>
        </div>
      </FormField>

      <div className="mt-auto flex justify-end gap-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Batal</Button>
        <Button type="submit" variant="primary">{initial ? "Simpan Perubahan" : "Simpan Parameter"}</Button>
      </div>
    </form>
  );
}
