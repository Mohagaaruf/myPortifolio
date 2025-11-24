import SectionTitle from "../components/SectionTitle.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A modern and responsive personal portfolio website built with React and Tailwind CSS.",
    tech: ["React", "Tailwind", "Vite"],
    link: "#",
  },
  {
    title: "Landing Page",
    description:
      "Conversion-focused landing page for a SaaS product with clean layout and responsive design.",
    tech: ["React", "Tailwind"],
    link: "#",
  },
  {
    title: "Dashboard UI",
    description:
      "A minimal dashboard interface with cards, charts and filters for analytics.",
    tech: ["React", "Tailwind"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle label="Projects" title="Some of my work" />
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
