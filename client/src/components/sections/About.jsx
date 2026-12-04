import { profile } from '../../data/profile';
import SectionHeading from '../SectionHeading';

export default function About() {
  // profile.education ditulis dari yang terbaru; timeline dibaca dari yang terlama
  const timeline = [...profile.education].reverse();

  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading id="about-title" title="From Information Systems to Full Stack Developer" />

        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
          <img
            src={profile.photo}
            alt={profile.photoAlt}
            width="480"
            height="560"
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-[6/7] w-full max-w-sm rounded-3xl border border-zinc-200 object-cover dark:border-zinc-800"
          />

          <div>
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 20)} className="text-muted first:text-zinc-900 dark:first:text-zinc-100">
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 className="mt-10 text-lg font-semibold">Education</h3>
            <ol className="mt-4 border-l border-zinc-200 dark:border-zinc-800">
              {timeline.map((education, index) => {
                const isLatest = index === timeline.length - 1;
                return (
                  <li key={education.title} className="relative pb-6 pl-6 last:pb-0">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1.5 -left-[5px] size-[9px] rounded-full ${
                        isLatest ? 'bg-accent-500' : 'border border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-950'
                      }`}
                    />
                    {education.period && <p className="text-muted text-sm">{education.period}</p>}
                    <p className="mt-0.5 font-medium">{education.title}</p>
                    <p className="text-muted">{education.place}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
