export default function SectionTitle({ label, title }) {
  return (
    <div className="mb-6">
      {label && (
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          {label}
        </p>
      )}
      <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
        {title}
      </h2>
    </div>
  );
}
