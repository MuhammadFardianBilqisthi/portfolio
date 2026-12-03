import { useState } from 'react';
import Modal from './Modal';

export default function ConfirmDialog({ open, title, message, confirmLabel = 'Hapus', onConfirm, onClose }) {
  const [isWorking, setIsWorking] = useState(false);

  const handleConfirm = async () => {
    setIsWorking(true);
    try {
      await onConfirm();
    } finally {
      setIsWorking(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title} size="max-w-md">
      <p className="text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={onClose} className="btn btn-outline">
          Batal
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={isWorking}
          className="btn bg-red-600 text-white hover:bg-red-700"
        >
          {isWorking ? 'Menghapus...' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
