import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const HOLD_MS = 4200; // lama tiap bentuk ditahan sebelum berganti

// Bentuk yang dibentuk partikel secara bergiliran (tanpa teks nama, agar tidak bertumpuk dengan judul Hero): teks (font 'heading' | 'mono'), 'database', atau 'knot'
const SHAPES = [
  { type: 'text', text: '</>', font: 'mono', width: 7.5 },
  { type: 'text', text: '{ }', font: 'mono', width: 6.5 },
  { type: 'database' },
  { type: 'knot' },
];

const isLightTheme = () => !document.documentElement.classList.contains('dark');

// Background partikel 3D di belakang Hero. Murni dekorasi: disembunyikan dari pembaca layar.
// pointerTargetRef: elemen section, agar partikel tetap bereaksi pada kursor meski tertutup konten.
export default function HeroBackground({ pointerTargetRef }) {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    let scene = null;
    let timer = null;

    // Modul three.js diunduh terpisah agar tidak menghambat tampilan awal
    import('../lib/particleScene')
      .then(({ createParticleScene }) =>
        createParticleScene(containerRef.current, {
          shapes: SHAPES,
          reduceMotion: Boolean(reduceMotion),
          isLight: isLightTheme(),
          pointerTarget: pointerTargetRef?.current || containerRef.current,
        })
      )
      .then((created) => {
        if (cancelled) return created.dispose();
        scene = created;
        let index = 0;
        scene.morphTo(index);
        // Ganti bentuk otomatis; dimatikan jika pengguna memilih "kurangi gerakan" di OS
        if (!reduceMotion) {
          timer = setInterval(() => {
            index = (index + 1) % SHAPES.length;
            scene.morphTo(index);
          }, HOLD_MS);
        }
      })
      .catch((error) => console.warn('3D background could not be loaded:', error)); // misalnya WebGL tidak tersedia

    // Ikuti perubahan tema terang/gelap
    const themeObserver = new MutationObserver(() => scene?.setLight(isLightTheme()));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelled = true;
      clearInterval(timer);
      themeObserver.disconnect();
      scene?.dispose();
    };
  }, [reduceMotion, pointerTargetRef]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* Di HP Hero sangat tinggi (teks + terminal), jadi kanvas dibatasi setinggi layar pertama agar bentuknya tampil di atas, di belakang judul */}
      <div ref={containerRef} className="absolute inset-x-0 top-0 h-[85svh] opacity-50 lg:inset-y-0 lg:h-auto lg:opacity-35 dark:opacity-60 dark:lg:opacity-45" />
      {/* Memudar di tepi bawah agar menyatu dengan section berikutnya */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-zinc-950" />
    </div>
  );
}
