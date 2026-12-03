import { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useAdminList } from '../useAdminList';
import { useToast } from '../../context/ToastContext';
import AdminPageHeader from '../components/AdminPageHeader';
import IconButton from '../components/IconButton';
import ListSkeleton from '../components/ListSkeleton';
import ConfirmDialog from '../../components/ConfirmDialog';
import StateMessage from '../../components/StateMessage';
import { ReplyIcon, TrashIcon } from '../../components/Icons';

const dateFormatter = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

export default function MessagesPage() {
  const { request } = useAuth();
  const showToast = useToast();
  const { items: messages, loading, error, reload } = useAdminList('/messages');
  const [deletingMessage, setDeletingMessage] = useState(null);

  const handleDelete = async () => {
    try {
      await request(`/messages/${deletingMessage.id}`, { method: 'DELETE' });
      showToast('Pesan dihapus');
      setDeletingMessage(null);
      reload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  let content;
  if (loading) {
    content = <ListSkeleton rows={3} />;
  } else if (error) {
    content = <StateMessage type="error" title="Pesan gagal dimuat" message={error.message} onRetry={reload} />;
  } else if (messages.length === 0) {
    content = <StateMessage title="Belum ada pesan" message="Pesan dari formulir kontak akan muncul di sini." />;
  } else {
    content = (
      <ul className="space-y-4">
        {messages.map((message) => (
          <li key={message.id} className="card p-5 md:p-6">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-50 font-semibold text-accent-700 dark:bg-accent-950 dark:text-accent-300"
              >
                {message.name[0]?.toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <p className="font-semibold">{message.name}</p>
                  <a href={`mailto:${message.email}`} className="text-muted truncate text-sm hover:underline">
                    {message.email}
                  </a>
                </div>
                <time dateTime={message.createdAt} className="text-muted text-xs">
                  {dateFormatter.format(new Date(message.createdAt))}
                </time>
              </div>
              <div className="flex">
                <a
                  href={`mailto:${message.email}?subject=${encodeURIComponent('Re: Pesan dari portofolio')}`}
                  aria-label={`Balas ${message.name}`}
                  title="Balas lewat email"
                  className="text-muted grid size-9 place-items-center rounded-full hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <ReplyIcon className="size-4" />
                </a>
                <IconButton label={`Hapus pesan dari ${message.name}`} variant="danger" onClick={() => setDeletingMessage(message)}>
                  <TrashIcon className="size-4" />
                </IconButton>
              </div>
            </div>
            <p className="mt-4 leading-relaxed whitespace-pre-line md:pl-14">{message.content}</p>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <AdminPageHeader
        title="Pesan masuk"
        description={loading ? 'Memuat...' : `${messages.length} pesan dari formulir kontak, terbaru di atas.`}
      />
      {content}

      <ConfirmDialog
        open={Boolean(deletingMessage)}
        title="Hapus pesan?"
        message={`Pesan dari ${deletingMessage?.name} akan dihapus permanen.`}
        onConfirm={handleDelete}
        onClose={() => setDeletingMessage(null)}
      />
    </>
  );
}
