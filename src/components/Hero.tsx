import { personal } from "@/lib/data";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-5xl mx-auto pt-20 relative">
      <div className="max-w-2xl">
        <p className="font-mono text-indigo-400 text-sm mb-5 tracking-widest uppercase">
          01. About
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white mb-3">
          {personal.name}
        </h1>
        <p className="text-lg sm:text-xl text-zinc-400 font-light mb-1">
          {personal.title}
        </p>
        <p className="text-sm text-zinc-600 font-mono mb-6">{personal.minors}</p>
        <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-xl">
          {personal.tagline}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#experience"
            className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
          >
            View Experience
          </a>
          <a
            href="#projects"
            className="px-6 py-3 rounded-full border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white text-sm font-medium transition-all"
          >
            Projects
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="px-6 py-3 rounded-full border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white text-sm font-medium transition-all"
          >
            {personal.email}
          </a>
        </div>
      </div>

      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.15), transparent)",
        }}
      />
    </section>
  );
}
