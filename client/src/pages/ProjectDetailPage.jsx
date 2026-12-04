import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { profile } from '../data/profile';
import { useFetch } from '../hooks/useFetch';
import Reveal from '../components/Reveal';
import Skeleton from '../components/Skeleton';
import StateMessage from '../components/StateMessage';
import TechBadge from '../components/TechBadge';
import { ArrowLeftIcon, ArrowUpRightIcon, GithubIcon } from '../components/Icons';

const CASE_STUDY_SECTIONS = [
  { key: 'problem', label: 'Problem' },
  { key: 'solution', label: 'Solution' },
  { key: 'role', label: 'My role' },
  { key: 'result', label: 'Result' },
];

// Ukuran dan jarak dibuat sama dengan konten asli agar layout tidak bergeser (CLS) saat data tiba
function DetailSkeleton() {
  return (
    <div aria-label="Loading project">
      <div className="max-w-3xl">
        <Skeleton className="h-10 w-2/3 md:h-[60px]" />
        <div className="mt-4 space-y-2">
          <Skeleton className="h-6 w-full md:h-7" />
          <Skeleton className="h-6 w-3/4 md:h-7" />
        </div>
        <div className="mt-6 flex gap-2">
          {[64, 72, 68, 88].map((width) => (
            <Skeleton key={width} className="h-[22px] rounded-full" style={{ width }} />
          ))}
        </div>
        <div className="mt-8 flex gap-3">
          <Skeleton className="h-10 w-36 rounded-full" />
          <Skeleton className="h-10 w-40 rounded-full" />
        </div>
      </div>
      <Skeleton className="mt-12 aspect-[16/10] w-full rounded-2xl" />
    </div>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const { data: project, loading, error, retry } = useFetch(`/projects/${id}`);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  useEffect(() => {
    if (project) document.title = `${project.title} — Case Study | ${profile.siteTitle}`;
    else if (error) document.title = `${error.status === 404 ? 'Project not found' : 'Failed to load project'} | ${profile.siteTitle}`;
  }, [project, error]);

  const caseStudy = CASE_STUDY_SECTIONS.filter((section) => project?.[section.key]);

  let content;
  if (loading) {
    content = <DetailSkeleton />;
  } else if (error) {
    content =
      error.status === 404 ? (
        <StateMessage titleAs="h1" title="Project not found" message="This project may have been deleted, or the link is wrong." />
      ) : (
        <StateMessage type="error" titleAs="h1" title="Failed to load project" message={error.message} onRetry={retry} />
      );
  } else {
    content = (
      <article>
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold text-balance md:text-6xl">{project.title}</h1>
          <p className="text-muted mt-4 text-lg md:text-xl">{project.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.techStack.map((tech) => (
              <li key={tech}>
                <TechBadge>{tech}</TechBadge>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                View demo <ArrowUpRightIcon className="size-4" />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                <GithubIcon className="size-4" /> Code on GitHub
              </a>
            )}
          </div>
        </header>

        {project.imageUrl && (
          <img
            src={project.imageUrl}
            alt={`Screenshot of ${project.title}`}
            width="1200"
            height="750"
            fetchPriority="high"
            className="mt-12 aspect-[16/10] w-full rounded-2xl border border-zinc-200 object-cover shadow-2xl shadow-zinc-900/10 dark:border-zinc-800"
          />
        )}

        {project.description && (
          <Reveal className="mt-14 max-w-3xl text-lg leading-relaxed">
            <p>{project.description}</p>
          </Reveal>
        )}

        {caseStudy.length > 0 && (
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {caseStudy.map((section, index) => (
              <Reveal key={section.key} delay={index * 0.06} className="card p-6 md:p-8">
                <p className="font-heading text-sm font-bold text-accent-600 dark:text-accent-400">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-2 text-2xl font-semibold">{section.label}</h2>
                <p className="text-muted mt-3 leading-relaxed">{project[section.key]}</p>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="card mt-14 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-semibold">Interested in how I work?</h2>
            <p className="text-muted mt-1">I'm open to Full Stack JavaScript Developer roles and freelance projects.</p>
          </div>
          <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-primary shrink-0">
            Contact me <ArrowUpRightIcon className="size-4" />
          </Link>
        </Reveal>
      </article>
    );
  }

  return (
    <div className="container-page pt-28 pb-20 md:pt-36 md:pb-28">
      <Link
        to={{ pathname: '/', hash: '#projects' }}
        className="text-muted mb-10 inline-flex items-center gap-2 text-sm font-medium transition hover:text-zinc-900 dark:hover:text-white"
      >
        <ArrowLeftIcon className="size-4" /> All projects
      </Link>
      {content}
    </div>
  );
}
