export default function ProjectCard({ title, description, tech, link }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm transition hover:border-primary hover:shadow-blue-500/20">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-300 flex-1">{description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-100"
          >
            {item}
          </span>
        ))}
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block text-sm text-primary hover:underline"
        >
          View project ↗
        </a>
      )}
    </article>
  );
}
