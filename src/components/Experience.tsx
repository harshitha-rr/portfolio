import { experiences, type Experience } from "@/lib/data";

const typeBadge: Record<Experience["type"], { label: string; classes: string }> = {
  work: {
    label: "Industry",
    classes: "text-emerald-400 border-emerald-500/30 bg-emerald-500/5",
  },
  research: {
    label: "Research",
    classes: "text-sky-400 border-sky-500/30 bg-sky-500/5",
  },
  leadership: {
    label: "Leadership",
    classes: "text-amber-400 border-amber-500/30 bg-amber-500/5",
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <p className="font-mono text-indigo-400 text-xs tracking-widest uppercase mb-3">
          02. History
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">Experience</h2>
        <p className="text-zinc-500 mt-3 max-w-xl">
          Where I&apos;ve worked, researched, and led.
        </p>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-white/5 hidden sm:block" />

        <div className="space-y-10">
          {experiences.map((exp) => {
            const badge = typeBadge[exp.type];
            return (
              <div
                key={`${exp.role}-${exp.org}`}
                className="sm:pl-8 relative group"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-indigo-500 -translate-x-[3.5px] hidden sm:block group-hover:bg-indigo-400 transition-colors" />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-semibold text-white">{exp.role}</h3>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-widest border rounded-full px-2 py-0.5 ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-sm text-indigo-300/80">{exp.org}</p>
                    <p className="text-xs text-zinc-600 mt-0.5">{exp.location}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 whitespace-nowrap sm:pt-1">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2 text-sm text-zinc-400 leading-relaxed">
                      <span className="text-indigo-500 mt-1.5 flex-shrink-0 text-xs">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
