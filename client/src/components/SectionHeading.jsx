export default function SectionHeading({ title, description, id }) {
  return (
    <div className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      {description && <p className="text-muted mt-4 text-lg">{description}</p>}
    </div>
  );
}
