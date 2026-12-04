import { useMemo, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import ProjectRow from '../ProjectRow';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import Skeleton from '../Skeleton';
import StateMessage from '../StateMessage';

const ALL = 'All';
const MAX_FILTERS = 5; // agar daftar filter tidak memenuhi layar HP

function ProjectSkeletons() {
  return (
    <ul className="space-y-20 lg:space-y-28" aria-label="Loading projects">
      {[1, 2].map((key) => (
        <li key={key} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <Skeleton className={`aspect-[16/10] rounded-2xl lg:col-span-7 ${key === 2 ? 'lg:order-2' : ''}`} />
          <div className="space-y-4 lg:col-span-5">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-10 w-4/5" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
            <div className="flex gap-2 pt-2">
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-14 rounded-full" />
            </div>
            <Skeleton className="h-11 w-44 rounded-full" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Projects({ projects, loading, error, onRetry }) {
  const [activeTech, setActiveTech] = useState(ALL);

  // Hanya teknologi yang benar-benar menyaring (tidak dipakai semua proyek), yang paling sering dipakai lebih dulu
  const techOptions = useMemo(() => {
    const list = projects || [];
    const counts = new Map();
    list.flatMap((project) => project.techStack).forEach((tech) => counts.set(tech, (counts.get(tech) || 0) + 1));
    const useful = [...counts].filter(([, count]) => count < list.length).sort((a, b) => b[1] - a[1]); // sort stabil: urutan asli dipertahankan saat jumlahnya sama
    return [ALL, ...useful.slice(0, MAX_FILTERS).map(([tech]) => tech)];
  }, [projects]);

  const visibleProjects =
    activeTech === ALL ? projects || [] : (projects || []).filter((project) => project.techStack.includes(activeTech));

  let content;
  if (loading) {
    content = <ProjectSkeletons />;
  } else if (error) {
    content = <StateMessage type="error" title="Failed to load projects" message={error.message} onRetry={onRetry} />;
  } else if (projects.length === 0) {
    content = <StateMessage title="No projects yet" message="Projects will be added soon." />;
  } else {
    content = (
      <>
        <Reveal>
          <div role="group" aria-label="Filter by technology" className="mb-14 flex flex-wrap gap-2">
            {techOptions.map((tech) => {
              const isActive = tech === activeTech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setActiveTech(tech)}
                  aria-pressed={isActive}
                  className={`relative isolate rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'border-transparent text-white'
                      : 'border-zinc-200 text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600'
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="filter-active"
                      className="absolute inset-0 -z-10 rounded-full bg-accent-600"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  {tech}
                </button>
              );
            })}
          </div>
        </Reveal>

        <ul className="space-y-20 lg:space-y-28">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                number={index + 1}
                total={visibleProjects.length}
                reversed={index % 2 === 1}
              />
            ))}
          </AnimatePresence>
        </ul>
      </>
    );
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-zinc-50 py-20 md:py-28 dark:bg-zinc-900/40">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Things I've built"
          description="Each project comes with a case study: the problem solved, the solution, my role, and the result."
        />
        {content}
      </div>
    </section>
  );
}
