import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { profile } from '../../data/profile';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

// Angka yang menghitung naik saat terlihat di layar
function CountUp({ value, duration = 1200 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    let frameId;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3; // melambat di akhir
      setDisplay(Math.round(eased * value));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, duration, reduceMotion]);

  return <span ref={ref}>{display}</span>;
}

export default function About({ projectCount, skillCount, loading }) {
  const stats = [
    { label: 'Proyek unggulan', value: projectCount },
    { label: 'Teknologi yang digunakan', value: skillCount },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading id="about-title" eyebrow="Tentang saya" title="Dari Sistem Informasi ke Full Stack Developer" />

        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
          <Reveal>
            <div className="relative mx-auto max-w-sm">
              <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-500/30 to-transparent blur-xl" />
              <img
                src={profile.photo}
                alt={`Foto ${profile.name}`}
                width="480"
                height="560"
                loading="lazy"
                decoding="async"
                className="aspect-[6/7] w-full rounded-3xl border border-zinc-200 object-cover dark:border-zinc-800"
              />
            </div>
          </Reveal>

          <div>
            <Reveal className="space-y-4 text-lg leading-relaxed">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 20)} className="text-muted first:text-zinc-900 dark:first:text-zinc-100">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <h3 className="mb-3 text-sm font-semibold tracking-widest uppercase">Pendidikan</h3>
              <ul className="space-y-2">
                {profile.education.map((education) => (
                  <li key={education.title} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-accent-500" />
                    <span>
                      <span className="font-medium">{education.title}</span>
                      <span className="text-muted"> · {education.place}</span>
                      {education.period && <span className="text-muted block text-sm">{education.period}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="card p-5 md:p-6">
                  <p className="font-heading text-4xl font-bold text-accent-600 md:text-5xl dark:text-accent-400">
                    {loading || stat.value == null ? '–' : <CountUp value={stat.value} />}
                  </p>
                  <p className="text-muted mt-1 text-sm">{stat.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
