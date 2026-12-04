import { useState } from 'react';
import FormField from '../../components/FormField';
import { fieldErrors } from '../../lib/api';

function toFormValues(project) {
  return {
    title: project.title || '',
    summary: project.summary || '',
    description: project.description || '',
    techStack: (project.techStack || []).join(', '),
    imageUrl: project.imageUrl || '',
    demoUrl: project.demoUrl || '',
    repoUrl: project.repoUrl || '',
    problem: project.problem || '',
    solution: project.solution || '',
    role: project.role || '',
    result: project.result || '',
    displayOrder: project.displayOrder ?? 0,
  };
}

const CASE_STUDY_FIELDS = [
  { name: 'problem', label: 'Problem', placeholder: 'What problem does this project solve?' },
  { name: 'solution', label: 'Solution', placeholder: 'How does the app solve it?' },
  { name: 'role', label: 'My role', placeholder: 'Which parts did you build yourself?' },
  { name: 'result', label: 'Result', placeholder: 'Measurable impact or outcome' },
];

export default function ProjectForm({ project, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(project));
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...values,
      techStack: values.techStack.split(',').map((tech) => tech.trim()).filter(Boolean),
      displayOrder: Number(values.displayOrder) || 0,
    };

    const clientErrors = {};
    if (!payload.title.trim()) clientErrors.title = 'Title is required';
    if (!payload.summary.trim()) clientErrors.summary = 'Summary is required';
    if (payload.techStack.length === 0) clientErrors.techStack = 'Add at least one technology';
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setIsSaving(true);
    try {
      await onSubmit(payload); // modal tertutup jika berhasil
    } catch (error) {
      setErrors(fieldErrors(error));
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-[1fr_120px]">
        <FormField label="Title" name="title" value={values.title} onChange={handleChange} error={errors.title} />
        <FormField label="Display order" name="displayOrder" type="number" min="0" value={values.displayOrder} onChange={handleChange} error={errors.displayOrder} />
      </div>
      <FormField label="Summary (shown on card)" name="summary" maxLength={300} value={values.summary} onChange={handleChange} error={errors.summary} />
      <FormField as="textarea" rows={3} label="Description" name="description" value={values.description} onChange={handleChange} error={errors.description} />
      <FormField
        label="Tech stack"
        name="techStack"
        value={values.techStack}
        onChange={handleChange}
        error={errors.techStack}
        hint="Separate with commas, e.g. React, Node.js, PostgreSQL"
      />

      <div>
        <FormField
          label="Image"
          name="imageUrl"
          value={values.imageUrl}
          onChange={handleChange}
          error={errors.imageUrl}
          hint="File path in client/public (e.g. /images/projects/app.webp) or a full URL"
        />
        {values.imageUrl && (
          <img src={values.imageUrl} alt="Image preview" className="mt-3 aspect-[16/10] w-48 rounded-lg border border-zinc-200 object-cover dark:border-zinc-700" />
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Demo link" name="demoUrl" type="url" placeholder="https://" value={values.demoUrl} onChange={handleChange} error={errors.demoUrl} />
        <FormField label="Repo link" name="repoUrl" type="url" placeholder="https://github.com/..." value={values.repoUrl} onChange={handleChange} error={errors.repoUrl} />
      </div>

      <fieldset className="space-y-5 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <legend className="px-2 text-sm font-semibold">Case study</legend>
        {CASE_STUDY_FIELDS.map((field) => (
          <FormField
            key={field.name}
            as="textarea"
            rows={2}
            label={field.label}
            name={field.name}
            placeholder={field.placeholder}
            value={values[field.name]}
            onChange={handleChange}
            error={errors[field.name]}
          />
        ))}
      </fieldset>

      <div className="flex justify-end gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
        <button type="button" onClick={onCancel} className="btn btn-outline">
          Cancel
        </button>
        <button type="submit" disabled={isSaving} className="btn btn-primary">
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}
