import { Link } from 'react-router';
import { m } from 'framer-motion';
import TechBadge from './TechBadge';
import { ArrowUpRightIcon, GithubIcon } from './Icons';

// Satu proyek dalam satu baris lebar; posisi gambar bergantian kiri-kanan (reversed)
export default function ProjectRow({ project, number, total, reversed }) {
  const caseStudyUrl = `/projects/${project.id}`;

  return (
    <m.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35 }}
      className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
    >
      {/* Gambar juga mengarah ke studi kasus; untuk keyboard cukup lewat link judul */}
      <Link
        to={caseStudyUrl}
        tabIndex={-1}
        aria-hidden="true"
        className={`group block overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-xl shadow-zinc-900/5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-800 ${
          reversed ? 'lg:order-2' : ''
        }`}
      >
        {project.imageUrl && (
          <img
            src={project.imageUrl}
            alt=""
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        )}
      </Link>

      <div className="lg:col-span-5">
        <p className="font-mono text-xs text-accent-600 dark:text-accent-400">
          {String(number).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
        <h3 className="mt-2 text-3xl font-bold text-balance md:text-4xl">
          <Link to={caseStudyUrl} className="transition hover:text-accent-600 dark:hover:text-accent-400">
            {project.title}
          </Link>
        </h3>
        <p className="text-muted mt-4 text-lg leading-relaxed">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.techStack.map((tech) => (
            <li key={tech}>
              <TechBadge>{tech}</TechBadge>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link to={caseStudyUrl} className="btn btn-primary">
            Read case study <ArrowUpRightIcon className="size-4" />
          </Link>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-outline" aria-label={`Demo ${project.title}`}>
              Demo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline !px-3"
              aria-label={`${project.title} source code on GitHub`}
            >
              <GithubIcon className="size-4" />
            </a>
          )}
        </div>
      </div>
    </m.li>
  );
}
