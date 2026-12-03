import { useEffect, useState } from 'react';

// Mengembalikan id section yang sedang berada di tengah layar
export function useScrollSpy(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!enabled) {
      setActiveId('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      // Garis deteksi tipis di sekitar tengah layar
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds, enabled]);

  return activeId;
}
