import { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../AuthContext';
import { useAdminList } from '../useAdminList';
import { useToast } from '../../context/ToastContext';
import AdminPageHeader from '../components/AdminPageHeader';
import IconButton from '../components/IconButton';
import ListSkeleton from '../components/ListSkeleton';
import ProjectForm from '../components/ProjectForm';
import ConfirmDialog from '../../components/ConfirmDialog';
import Modal from '../../components/Modal';
import StateMessage from '../../components/StateMessage';
import TechBadge from '../../components/TechBadge';
import { ArrowUpRightIcon, PencilIcon, PlusIcon, TrashIcon } from '../../components/Icons';

export default function ProjectsPage() {
  const { request } = useAuth();
  const showToast = useToast();
  const { items: projects, loading, error, reload } = useAdminList('/projects');
  const [editingProject, setEditingProject] = useState(null); // null = modal tertutup, {} = proyek baru
  const [deletingProject, setDeletingProject] = useState(null);

  const isNew = editingProject && !editingProject.id;
  const openNewForm = () => setEditingProject({ displayOrder: projects.length + 1 });

  const handleSave = async (payload) => {
    try {
      if (isNew) {
        await request('/projects', { method: 'POST', body: payload });
      } else {
        await request(`/projects/${editingProject.id}`, { method: 'PUT', body: payload });
      }
      showToast(isNew ? 'Project added' : 'Changes saved');
      setEditingProject(null);
      reload();
    } catch (err) {
      showToast(err.message, 'error');
      throw err; // diteruskan ke form untuk menampilkan error per field
    }
  };

  const handleDelete = async () => {
    try {
      await request(`/projects/${deletingProject.id}`, { method: 'DELETE' });
      showToast(`"${deletingProject.title}" deleted`);
      setDeletingProject(null);
      reload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  let content;
  if (loading) {
    content = <ListSkeleton />;
  } else if (error) {
    content = <StateMessage type="error" title="Failed to load projects" message={error.message} onRetry={reload} />;
  } else if (projects.length === 0) {
    content = (
      <StateMessage title="No projects yet" message="Add your first project to show it on the portfolio.">
        <button type="button" onClick={openNewForm} className="btn btn-primary">
          <PlusIcon className="size-4" /> Add project
        </button>
      </StateMessage>
    );
  } else {
    content = (
      <ul className="space-y-3">
        {projects.map((project) => (
          <li key={project.id} className="card flex items-center gap-4 p-3 pr-4">
            <div className="aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg bg-zinc-100 sm:w-28 dark:bg-zinc-800">
              {project.imageUrl && <img src={project.imageUrl} alt="" loading="lazy" className="size-full object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{project.title}</p>
              <p className="text-muted truncate text-sm">{project.summary}</p>
              <div className="mt-2 hidden flex-wrap gap-1.5 sm:flex">
                {project.techStack.slice(0, 5).map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>
            </div>
            <span className="text-muted hidden text-xs whitespace-nowrap md:inline">Order {project.displayOrder}</span>
            <div className="flex">
              <Link
                to={`/projects/${project.id}`}
                target="_blank"
                aria-label={`View ${project.title} on site`}
                title="View on site"
                className="text-muted hidden size-9 place-items-center rounded-full hover:bg-zinc-100 hover:text-zinc-900 sm:grid dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <ArrowUpRightIcon className="size-4" />
              </Link>
              <IconButton label={`Edit ${project.title}`} onClick={() => setEditingProject(project)}>
                <PencilIcon className="size-4" />
              </IconButton>
              <IconButton label={`Delete ${project.title}`} variant="danger" onClick={() => setDeletingProject(project)}>
                <TrashIcon className="size-4" />
              </IconButton>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description="Lowest display order appears first on the public page."
        action={
          projects.length > 0 && (
            <button type="button" onClick={openNewForm} className="btn btn-primary">
              <PlusIcon className="size-4" /> Add project
            </button>
          )
        }
      />
      {content}

      <Modal open={Boolean(editingProject)} onClose={() => setEditingProject(null)} title={isNew ? 'Add project' : 'Edit project'}>
        <ProjectForm project={editingProject || {}} onSubmit={handleSave} onCancel={() => setEditingProject(null)} />
      </Modal>

      <ConfirmDialog
        open={Boolean(deletingProject)}
        title="Delete project?"
        message={`"${deletingProject?.title}" will be permanently deleted and cannot be restored.`}
        onConfirm={handleDelete}
        onClose={() => setDeletingProject(null)}
      />
    </>
  );
}
