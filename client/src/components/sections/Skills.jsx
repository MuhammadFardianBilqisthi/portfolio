import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import Skeleton from '../Skeleton';
import StateMessage from '../StateMessage';
import SkillIcon from '../SkillIcon';

const CATEGORIES = [
  { key: 'frontend', label: 'Frontend', description: 'Fast, responsive interfaces' },
  { key: 'backend', label: 'Backend & Integrations', description: 'APIs, authentication, AI, and payments' },
  { key: 'database', label: 'Database', description: 'Data modeling and storage' },
  { key: 'tools', label: 'Tools & Deployment', description: 'Version control and server deployment' },
];

function SkillSkeletons() {
  return (
    <div className="grid gap-6 md:grid-cols-2" aria-label="Loading skills">
      {[1, 2, 3, 4].map((key) => (
        <div key={key} className="card space-y-4 p-6">
          <Skeleton className="h-6 w-32" />
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((item) => (
              <Skeleton key={item} className="h-12" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skills({ skills, loading, error, onRetry }) {
  let content;
  if (loading) {
    content = <SkillSkeletons />;
  } else if (error) {
    content = <StateMessage type="error" title="Failed to load skills" message={error.message} onRetry={onRetry} />;
  } else if (skills.length === 0) {
    content = <StateMessage title="No skills yet" />;
  } else {
    const groups = CATEGORIES.map((category) => ({
      ...category,
      items: skills.filter((skill) => skill.category === category.key),
    })).filter((group) => group.items.length > 0);

    content = (
      <div className="grid gap-6 md:grid-cols-2">
        {groups.map((group, index) => (
          <Reveal key={group.key} delay={index * 0.08} className="card p-6 md:p-7">
            <h3 className="text-xl font-semibold">{group.label}</h3>
            <p className="text-muted mt-1 text-sm">{group.description}</p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {group.items.map((skill) => (
                <li
                  key={skill.id}
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 p-2 pr-3 transition duration-200 hover:-translate-y-0.5 hover:border-accent-300 dark:border-zinc-800 dark:hover:border-accent-700"
                >
                  <SkillIcon name={skill.name} icon={skill.icon} />
                  <span className="text-sm leading-snug font-medium">{skill.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    );
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="Technologies I use"
          description="Focused on the JavaScript ecosystem, from the browser to the database."
        />
        {content}
      </div>
    </section>
  );
}
