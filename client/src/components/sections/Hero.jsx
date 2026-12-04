import { useRef } from 'react';
import { Link } from 'react-router';
import { profile } from '../../data/profile';
import ApiTerminal from '../ApiTerminal';
import HeroBackground from '../HeroBackground';
import SocialLinks from '../SocialLinks';
import { ArrowUpRightIcon, DownloadIcon, MapPinIcon } from '../Icons';

// Animasi masuk memakai CSS (bukan Framer Motion) agar teks Hero tampil secepat mungkin.
// motion-safe: animasi dilewati jika pengguna memilih "kurangi gerakan" di OS.
const FADE_UP = 'motion-safe:animate-fade-up';
const delay = (order) => ({ animationDelay: `${order * 80}ms` });

export default function Hero({ projects }) {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <HeroBackground pointerTargetRef={sectionRef} />
      <div className="container-page grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-14">
        <div>
          {profile.openToWork && (
            <p
              style={delay(0)}
              className={`${FADE_UP} mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 font-mono text-xs font-medium dark:border-zinc-800`}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </p>
          )}

          <h1 id="hero-title" style={delay(1)} className={`${FADE_UP} text-5xl leading-[0.95] font-extrabold sm:text-6xl lg:text-7xl`}>
            {profile.greeting}
          </h1>

          <p style={delay(2)} className={`${FADE_UP} font-heading mt-4 text-2xl font-semibold text-accent-600 md:text-3xl dark:text-accent-400`}>
            {profile.role}
          </p>

          <p style={delay(3)} className={`${FADE_UP} text-muted mt-6 max-w-xl text-lg`}>
            {profile.pitch}
          </p>

          <div style={delay(4)} className={`${FADE_UP} mt-9 flex flex-col gap-3 sm:flex-row`}>
            <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-primary !px-7 !py-3.5 text-base">
              Contact Me <ArrowUpRightIcon className="size-4" />
            </Link>
            <a href={profile.cvUrl} download={profile.cvFileName} className="btn btn-outline !px-7 !py-3.5 text-base">
              <DownloadIcon className="size-4" /> Download CV
            </a>
          </div>

          <div style={delay(5)} className={`${FADE_UP} text-muted mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm`}>
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="size-4" /> {profile.location}
            </span>
            <SocialLinks className="-ml-2" />
          </div>
        </div>

        <div style={delay(3)} className={FADE_UP}>
          <ApiTerminal
            projects={projects.data || []}
            loading={projects.loading}
            error={projects.error}
            durationMs={projects.durationMs}
          />
        </div>
      </div>
    </section>
  );
}
