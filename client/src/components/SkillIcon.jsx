import { useState } from 'react';

// Ikon dari simpleicons.org; jika slug kosong atau tidak ditemukan, tampilkan huruf pertama
export default function SkillIcon({ name, icon }) {
  const [failedIcon, setFailedIcon] = useState(null);
  const showImage = icon && failedIcon !== icon;

  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700">
      {showImage ? (
        <img
          src={`https://cdn.simpleicons.org/${icon}`}
          alt=""
          width="20"
          height="20"
          loading="lazy"
          decoding="async"
          onError={() => setFailedIcon(icon)}
          className="size-5"
        />
      ) : (
        <span className="text-sm font-bold text-zinc-700">{name?.[0]?.toUpperCase() || '?'}</span>
      )}
    </span>
  );
}
