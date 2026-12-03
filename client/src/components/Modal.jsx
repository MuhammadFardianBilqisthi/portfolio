import { useEffect, useRef } from 'react';
import { XIcon } from './Icons';

// Memakai <dialog> bawaan browser: tombol Esc, fokus keyboard, dan backdrop sudah ditangani
export default function Modal({ open, onClose, title, children, size = 'max-w-2xl' }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // Klik di area gelap (di luar konten) menutup modal
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-labelledby="modal-title"
      className={`open:animate-dialog-in m-auto w-[calc(100%-2rem)] ${size} rounded-2xl bg-white text-zinc-900 shadow-2xl backdrop:bg-zinc-950/60 backdrop:backdrop-blur-sm dark:bg-zinc-900 dark:text-zinc-100`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <h2 id="modal-title" className="text-lg font-semibold">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="text-muted grid size-9 place-items-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <XIcon />
        </button>
      </div>
      {/* Konten hanya dirender saat terbuka, sehingga form selalu mulai dari keadaan bersih */}
      <div className="max-h-[75vh] overflow-y-auto p-6">{open && children}</div>
    </dialog>
  );
}
