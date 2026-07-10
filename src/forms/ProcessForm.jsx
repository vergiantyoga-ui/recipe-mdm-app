import { useState } from "react";
import FormField from "../components/ui/FormField";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import MultiSelectChips from "../components/ui/MultiSelectChips";
import CheckList from "../components/ui/CheckList";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { CATEGORIES, JENIS_PROSES, INPUT_HASIL_OPTIONS, AUTOMATION_OPTIONS } from "../data/processes";
import { initialParameters } from "../data/parameters";

const emptyForm = {
  name: "", category: "", inputHasil: "-", automation: "Manual", jenisProses: [], parameterIds: [], isDefault: false, usedInBR: 0,
};

export default function ProcessForm({ initial, onSubmit, onCancel, checkDuplicate }) {
  const [form, setForm] = useState(initial ? { ...initial } : emptyForm);
  const [errors, setErrors] = useState({});
  const isDefaultLocked = !!form.isDefault;

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Data [Prosedur Kerja] Belum Diisi";
    else if (checkDuplicate?.(form.name, form.id)) next.name = "Gagal Simpan: Data Sudah Tersedia pada Master Data";
    if (!form.category) next.category = "Data [Kategori] Belum Diisi";
    if (form.jenisProses.length === 0) next.jenisProses = "Data [Jenis Proses] Belum Diisi";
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
      {isDefaultLocked && (
        <div className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-[12.5px] text-amber-700">
          <Badge tone="warning">Prosedur Default</Badge>
          Sebagian field terkunci karena bersifat baku/hardcoded sesuai URS.
        </div>
      )}

      <FormField label="Prosedur Kerja" required error={errors.name} htmlFor="prc-name">
        <Input
          id="prc-name"
          value={form.name}
          invalid={!!errors.name}
          disabled={isDefaultLocked}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Contoh: Cek Spesifikasi Bahan Baku"
        />
      </FormField>

      <FormField label="Kategori" required error={errors.category} htmlFor="prc-category">
        <Select id="prc-category" value={form.category} invalid={!!errors.category} disabled={isDefaultLocked} onChange={(e) => set("category", e.target.value)}>
          <option value="">Pilih kategori...</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
      </FormField>

      <FormField label="Jenis Proses" required error={errors.jenisProses} hint="Menentukan step ini muncul pada tab jenis proses apa saja.">
        <MultiSelectChips options={JENIS_PROSES} value={form.jenisProses} onChange={(v) => set("jenisProses", v)} />
      </FormField>

      <FormField label="Input Hasil" hint="Jenis input yang harus diisi operator saat eksekusi.">
        <Select value={form.inputHasil} disabled={isDefaultLocked} onChange={(e) => set("inputHasil", e.target.value)}>
          {INPUT_HASIL_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </Select>
      </FormField>

      <FormField label="Automation (Mesin)" hint="Menandakan apakah instruksi ini dijalankan mesin atau manual.">
        <MultiSelectChips options={AUTOMATION_OPTIONS} value={[form.automation]} onChange={(v) => set("automation", v[v.length - 1] || "Manual")} />
      </FormField>

      {form.automation === "Mesin" && (
        <FormField label="Set Mesin — Parameter" hint="Parameter yang aktif ketika instruksi ini dijalankan oleh mesin.">
          <CheckList options={initialParameters} value={form.parameterIds} onChange={(v) => set("parameterIds", v)} />
        </FormField>
      )}

      <div className="mt-auto flex justify-end gap-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Batal</Button>
        <Button type="submit" variant="primary">{initial ? "Simpan Perubahan" : "Simpan Instruksi"}</Button>
      </div>
    </form>
  );
}
