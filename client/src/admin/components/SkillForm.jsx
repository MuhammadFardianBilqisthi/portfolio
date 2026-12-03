import { useState } from 'react';
import FormField from '../../components/FormField';
import SkillIcon from '../../components/SkillIcon';
import { fieldErrors } from '../../lib/api';

export const SKILL_CATEGORIES = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'database', label: 'Database' },
  { value: 'tools', label: 'Tools' },
];

export default function SkillForm({ skill, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    name: skill.name || '',
    category: skill.category || 'frontend',
    icon: skill.icon || '',
    displayOrder: skill.displayOrder ?? 0,
  });
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!values.name.trim()) {
      setErrors({ name: 'Nama skill wajib diisi' });
      return;
    }

    setIsSaving(true);
    try {
      await onSubmit({ ...values, displayOrder: Number(values.displayOrder) || 0 });
    } catch (error) {
      setErrors(fieldErrors(error));
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormField label="Nama" name="name" value={values.name} onChange={handleChange} error={errors.name} placeholder="Contoh: React" />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField as="select" label="Kategori" name="category" value={values.category} onChange={handleChange} error={errors.category}>
          {SKILL_CATEGORIES.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </FormField>
        <FormField label="Urutan tampil" name="displayOrder" type="number" min="0" value={values.displayOrder} onChange={handleChange} error={errors.displayOrder} />
      </div>
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <FormField
            label="Slug ikon"
            name="icon"
            value={values.icon}
            onChange={handleChange}
            error={errors.icon}
            placeholder="react"
            hint="Cari slug di simpleicons.org, contoh: nodedotjs, postgresql"
          />
        </div>
        {/* Pratinjau ikon; disejajarkan dengan input, bukan dengan teks petunjuk */}
        <div className={errors.icon ? 'mb-9' : 'mb-7'}>
          <SkillIcon name={values.name} icon={values.icon.trim()} />
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
        <button type="button" onClick={onCancel} className="btn btn-outline">
          Batal
        </button>
        <button type="submit" disabled={isSaving} className="btn btn-primary">
          {isSaving ? 'Menyimpan...' : 'Simpan'}
        </button>
      </div>
    </form>
  );
}
