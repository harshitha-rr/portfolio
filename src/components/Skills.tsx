import { skills, coursework } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <p className="font-mono text-indigo-400 text-xs tracking-widest uppercase mb-3">
          04. Toolkit
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">Skills</h2>
        <p className="text-zinc-500 mt-3 max-w-xl">
          Languages, frameworks, and tools I work with.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-400 mb-4">
              {group.category}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-zinc-300"
                >
                  <span className="w-1 h-1 rounded-full bg-indigo-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-400 mb-4">
          Relevant Coursework
        </h3>
        <div className="flex flex-wrap gap-2">
          {coursework.map((c) => (
            <span
              key={c}
              className="text-xs text-zinc-400 border border-white/8 bg-white/[0.02] rounded-full px-3 py-1"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
