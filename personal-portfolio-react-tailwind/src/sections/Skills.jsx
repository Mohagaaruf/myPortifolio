import SectionTitle from "../components/SectionTitle.jsx";

const skills = [
  "React.js",
  "JavaScript (ES6+)",
  "TypeScript",
  "Tailwind CSS",
  "HTML & CSS",
  "REST APIs",
  "Git & GitHub",
  "Responsive Design",
];

export default function Skills() {
  return (
    <section id="skills" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle label="Skills" title="Technologies I work with" />
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-100 md:text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
