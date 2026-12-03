import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-14">
      <p className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-accent-600 uppercase dark:text-accent-400">
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      {description && <p className="text-muted mt-4 text-lg">{description}</p>}
    </Reveal>
  );
}
