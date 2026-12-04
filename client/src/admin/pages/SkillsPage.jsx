import { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useAdminList } from '../useAdminList';
import { useToast } from '../../context/ToastContext';
import AdminPageHeader from '../components/AdminPageHeader';
import IconButton from '../components/IconButton';
import ListSkeleton from '../components/ListSkeleton';
import SkillForm, { SKILL_CATEGORIES } from '../components/SkillForm';
import ConfirmDialog from '../../components/ConfirmDialog';
import Modal from '../../components/Modal';
import SkillIcon from '../../components/SkillIcon';
import StateMessage from '../../components/StateMessage';
import { PencilIcon, PlusIcon, TrashIcon } from '../../components/Icons';

export default function SkillsPage() {
  const { request } = useAuth();
  const showToast = useToast();
  const { items: skills, loading, error, reload } = useAdminList('/skills');
  const [editingSkill, setEditingSkill] = useState(null);
  const [deletingSkill, setDeletingSkill] = useState(null);

  const isNew = editingSkill && !editingSkill.id;
  const openNewForm = (category = 'frontend') => {
    const count = skills.filter((skill) => skill.category === category).length;
    setEditingSkill({ category, displayOrder: count + 1 });
  };

  const handleSave = async (payload) => {
    try {
      if (isNew) {
        await request('/skills', { method: 'POST', body: payload });
      } else {
        await request(`/skills/${editingSkill.id}`, { method: 'PUT', body: payload });
      }
      showToast(isNew ? `${payload.name} added` : 'Changes saved');
      setEditingSkill(null);
      reload();
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const handleDelete = async () => {
    try {
      await request(`/skills/${deletingSkill.id}`, { method: 'DELETE' });
      showToast(`${deletingSkill.name} deleted`);
      setDeletingSkill(null);
      reload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  let content;
  if (loading) {
    content = <ListSkeleton />;
  } else if (error) {
    content = <StateMessage type="error" title="Failed to load skills" message={error.message} onRetry={reload} />;
  } else {
    content = (
      <div className="grid gap-6 lg:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          const items = skills.filter((skill) => skill.category === category.value);
          return (
            <section key={category.value} aria-labelledby={`category-${category.value}`} className="card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 id={`category-${category.value}`} className="font-semibold">
                  {category.label} <span className="text-muted text-sm font-normal">({items.length})</span>
                </h2>
                <IconButton label={`Add ${category.label} skill`} onClick={() => openNewForm(category.value)}>
                  <PlusIcon className="size-4" />
                </IconButton>
              </div>
              {items.length === 0 ? (
                <p className="text-muted rounded-xl border border-dashed border-zinc-300 p-4 text-center text-sm dark:border-zinc-700">
                  No skills in this category yet
                </p>
              ) : (
                <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {items.map((skill) => (
                    <li key={skill.id} className="flex items-center gap-3 py-2">
                      <SkillIcon name={skill.name} icon={skill.icon} />
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">{skill.name}</span>
                      <span className="text-muted text-xs">#{skill.displayOrder}</span>
                      <IconButton label={`Edit ${skill.name}`} onClick={() => setEditingSkill(skill)}>
                        <PencilIcon className="size-4" />
                      </IconButton>
                      <IconButton label={`Delete ${skill.name}`} variant="danger" onClick={() => setDeletingSkill(skill)}>
                        <TrashIcon className="size-4" />
                      </IconButton>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    );
  }

  return (
    <>
      <AdminPageHeader
        title="Skills"
        description={`${skills.length} ${skills.length === 1 ? 'skill' : 'skills'} in ${SKILL_CATEGORIES.length} categories.`}
        action={
          <button type="button" onClick={() => openNewForm()} className="btn btn-primary">
            <PlusIcon className="size-4" /> Add skill
          </button>
        }
      />
      {content}

      <Modal open={Boolean(editingSkill)} onClose={() => setEditingSkill(null)} title={isNew ? 'Add skill' : 'Edit skill'} size="max-w-lg">
        <SkillForm skill={editingSkill || {}} onSubmit={handleSave} onCancel={() => setEditingSkill(null)} />
      </Modal>

      <ConfirmDialog
        open={Boolean(deletingSkill)}
        title="Delete skill?"
        message={`${deletingSkill?.name} will be removed from the portfolio page.`}
        onConfirm={handleDelete}
        onClose={() => setDeletingSkill(null)}
      />
    </>
  );
}
