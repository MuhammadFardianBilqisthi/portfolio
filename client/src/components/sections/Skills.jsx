import { Link } from 'react-router';
import SectionHeading from '../SectionHeading';
import Skeleton from '../Skeleton';
import StateMessage from '../StateMessage';
import SkillIcon from '../SkillIcon';

const CATEGORIES = [
  { key: 'frontend', label: 'Frontend', description: 'Fast, responsive interfaces' },
  { key: 'backend', label: 'Backend & integrations', description: 'APIs, authentication, AI, and payments' },
  { key: 'database', label: 'Database', description: 'Data modeling and storage' },
  { key: 'tools', label: 'Tools & deployment', description: 'Version control and server deployment' },
];

const normalize = (text) => text.toLowerCase().trim();

// Semua proyek ditulis dengan JavaScript, meski tidak dicantumkan di daftar tech-nya
const USED_EVERYWHERE = ['javascript'];

// Cocok jika nama sama persis, atau nama skill adalah versi panjang dari nama tech
// ("Midtrans Snap" ↔ "Midtrans"), kecuali nama pendek itu juga skill tersendiri ("React Router" ≠ "React")
function projectsUsing(skillName, projects, skillNames) {
  const skill = normalize(skillName);
  if (USED_EVERYWHERE.includes(skill)) return projects;
  return projects.filter((project) =>
    project.techStack.some((tech) => {
      const name = normalize(tech);
      return name === skill || (skill.startsWith(`${name} `) && !skillNames.has(name));
    })
  );
}

// Nama pendek proyek untuk tautan, misalnya "BigFam Cake Pre-order App" → "BigFam"
const shortTitle = (title) => title.split(' ')[0];

function SkillSkeletons() {
  return (
    <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800" aria-label="Loading skills">
      {[1, 2, 3].map((key) => (
        <div key={key} className="grid gap-6 py-8 md:grid-cols-[14rem_1fr]">
          <Skeleton className="h-6 w-32" />
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <Skeleton key={item} className="h-9 w-2/3" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillRow({ skill, projects }) {
  return (
    <li className="flex items-center gap-3 py-2">
      <SkillIcon name={skill.name} icon={skill.icon} />
      <span className="font-medium">{skill.name}</span>
      <span className="text-muted ml-auto text-right text-sm">
        {projects.map((project, index) => (
          <span key={project.id}>
            {index > 0 && ', '}
            <Link to={`/projects/${project.id}`} className="underline-offset-4 hover:text-accent-600 hover:underline dark:hover:text-accent-400">
              {shortTitle(project.title)}
            </Link>
          </span>
        ))}
      </span>
    </li>
  );
}

// Skill dikelompokkan per kategori. Skill yang dipakai di proyek tampil di atas beserta proyeknya,
// sisanya cukup disebut dalam satu baris agar keahlian utama lebih menonjol.
export default function Skills({ skills, projects, loading, error, onRetry }) {
  let content;
  if (loading) {
    content = <SkillSkeletons />;
  } else if (error) {
    content = <StateMessage type="error" title="Failed to load skills" message={error.message} onRetry={onRetry} />;
  } else if (skills.length === 0) {
    content = <StateMessage title="No skills yet" />;
  } else {
    const skillNames = new Set(skills.map((skill) => normalize(skill.name)));
    const groups = CATEGORIES.map((category) => {
      const items = skills
        .filter((skill) => skill.category === category.key)
        .map((skill) => ({ skill, projects: projectsUsing(skill.name, projects || [], skillNames) }));
      return {
        ...category,
        used: items.filter((item) => item.projects.length > 0).sort((a, b) => b.projects.length - a.projects.length),
        other: items.filter((item) => item.projects.length === 0).map((item) => item.skill.name),
      };
    }).filter((group) => group.used.length + group.other.length > 0);

    content = (
      <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {groups.map((group) => (
          <div key={group.key} className="grid gap-4 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
            <div>
              <h3 className="text-xl font-semibold">{group.label}</h3>
              <p className="text-muted mt-1 text-sm">{group.description}</p>
            </div>
            <div>
              {group.used.length > 0 && (
                <ul className="max-w-2xl">
                  {group.used.map(({ skill, projects: usedIn }) => (
                    <SkillRow key={skill.id} skill={skill} projects={usedIn} />
                  ))}
                </ul>
              )}
              {group.other.length > 0 && (
                <p className={`text-muted max-w-2xl text-sm leading-relaxed ${group.used.length > 0 ? 'mt-4' : ''}`}>
                  {group.used.length > 0 ? 'Also: ' : ''}
                  {group.other.join(', ')}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          title="Technologies I use"
          description="Each one is linked to the projects where I used it."
        />
        {content}
      </div>
    </section>
  );
}
