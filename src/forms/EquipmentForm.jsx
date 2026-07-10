import { useState } from "react";
import { Upload, X, FileImage } from "lucide-react";
import FormField from "../components/ui/FormField";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Textarea from "../components/ui/Textarea";
import MultiSelectChips from "../components/ui/MultiSelectChips";
import Button from "../components/ui/Button";
import { EQUIPMENT_TYPES, PLANTS } from "../data/equipment";

const MAX_FILE_MB = 2;
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

const emptyForm = { name: "", type: "", plants: [], spec: "", photo: null };

export default function EquipmentForm({ initial, onSubmit, onCancel, checkDuplicate }) {
  const [form, setForm] = useState(initial ? { ...initial } : emptyForm);
  const [errors, setErrors] = useState({});

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors((er) => ({ ...er, photo: "Gagal Simpan: Format File Tidak Sesuai" }));
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setErrors((er) => ({ ...er, photo: "Gagal Simpan: Ukuran File Melebihi Batas Maksimum" }));
      return;
    }
    setErrors((er) => ({ ...er, photo: undefined }));
    set("photo", { name: file.name, size: file.size });
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Data [Nama Peralatan] Belum Diisi";
    else if (checkDuplicate?.(form.name, form.id)) next.name = "Gagal Simpan: Data Sudah Tersedia pada Master Data";
    if (!form.type) next.type = "Data [Tipe] Belum Diisi";
    if (form.plants.length === 0) next.plants = "Pilih minimal satu Plant";
    if (!form.spec.trim()) next.spec = "Data [Spesifikasi] Belum Diisi";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
      <FormField label="Nama Peralatan" required error={errors.name} htmlFor="eq-name">
        <Input
          id="eq-name"
          value={form.name}
          invalid={!!errors.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Contoh: Tangki Maintank 500L"
        />
      </FormField>

      <FormField label="Tipe" required error={errors.type} hint="Kategori sudah ditentukan oleh RDP." htmlFor="eq-type">
        <Select id="eq-type" value={form.type} invalid={!!errors.type} onChange={(e) => set("type", e.target.value)}>
          <option value="">Pilih tipe...</option>
          {EQUIPMENT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </Select>
      </FormField>

      <FormField label="Plant" required error={errors.plants} hint="Dapat memilih lebih dari satu plant.">
        <MultiSelectChips options={PLANTS} value={form.plants} onChange={(v) => set("plants", v)} />
      </FormField>

      <FormField label="Spesifikasi" required error={errors.spec} hint="Dapat mencakup ukuran, jenis, atau nama lain peralatan." htmlFor="eq-spec">
        <Textarea
          id="eq-spec"
          rows={3}
          value={form.spec}
          invalid={!!errors.spec}
          onChange={(e) => set("spec", e.target.value)}
          placeholder="Deskripsikan spesifikasi peralatan..."
        />
      </FormField>

      <FormField label="Foto (opsional)" error={errors.photo} hint="Format JPEG/JPG/PNG, maksimal 2 MB.">
        {form.photo ? (
          <div className="flex items-center gap-2 rounded-lg border border-ink-200 bg-ink-50 px-3 py-2 text-[13px]">
            <FileImage size={16} className="text-ink-400" />
            <span className="flex-1 truncate text-ink-700">{form.photo.name}</span>
            <button type="button" onClick={() => set("photo", null)} className="text-ink-400 hover:text-red-600" aria-label="Hapus foto">
              <X size={14} />
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-ink-300 bg-ink-50/50 px-3 py-3 text-[13px] font-medium text-ink-500 hover:border-brand-400 hover:text-brand-600">
            <Upload size={15} />
            Unggah foto peralatan
            <input type="file" accept="image/png,image/jpeg,image/jpg" className="hidden" onChange={handlePhoto} />
          </label>
        )}
      </FormField>

      <div className="mt-auto flex justify-end gap-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Batal</Button>
        <Button type="submit" variant="primary">{initial ? "Simpan Perubahan" : "Simpan Peralatan"}</Button>
      </div>
    </form>
  );
}
