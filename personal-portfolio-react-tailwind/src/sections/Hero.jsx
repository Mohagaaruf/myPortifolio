import PrimaryButton from "../components/PrimaryButton.jsx";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-gradient-to-b from-background via-slate-950 to-background"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-16 md:flex-row md:items-center">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Full-Stack Developer
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl md:leading-tight">
            Hi, I&apos;m <span className="text-primary">muhammed</span> 👋
          </h1>
          <p className="mt-4 max-w-xl text-sm text-slate-300 md:text-base">
            I build clean, responsive and modern web interfaces using{" "}
            <span className="font-semibold text-slate-100">React.js</span> and{" "}
            <span className="font-semibold text-slate-100">Tailwind CSS</span>.
            I focus on performance, accessibility and great user experience.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <PrimaryButton href="#projects">View Projects</PrimaryButton>
            <a
              href="#contact"
              className="text-sm text-slate-300 underline-offset-4 hover:text-white hover:underline"
            >
              Contact me →
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="relative h-56 w-56 rounded-3xl border border-slate-800 bg-slate-900/80 shadow-xl shadow-blue-500/20">
            <div className="flex h-full w-full items-center justify-center text-6xl">
              <span role="img" aria-label="developer">
                👨‍💻
              </span>
            </div>
            <div className="absolute -top-3 -right-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-lg">
              Available for work
            </div>
            <div className="absolute -bottom-3 -left-3 rounded-full bg-slate-900 px-3 py-1 text-[11px] text-slate-300 border border-slate-700">
              React · Tailwind · JavaScript
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
