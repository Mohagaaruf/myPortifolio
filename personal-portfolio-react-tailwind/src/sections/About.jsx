import SectionTitle from "../components/SectionTitle.jsx";

export default function About() {
  return (
    <section id="about" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle label="About" title="A bit about me" />
        <div className="grid gap-8 md:grid-cols-2">
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            I&apos;m a frontend developer who enjoys turning ideas into
            visually appealing and functional web experiences. I love working
            with modern technologies like React, Tailwind CSS and Vite to build
            fast and maintainable interfaces.
          </p>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            My focus is on writing clean, reusable code, creating accessible
            UIs and collaborating closely with designers and teams. I&apos;m
            always learning and experimenting with new tools and best practices
            to improve my workflow.
          </p>
        </div>
      </div>
    </section>
  );
}
