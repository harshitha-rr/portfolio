import { projects, type Project } from "@/lib/data";

function ExternalIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className={`group relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5 ${
        project.highlight
          ? "border-indigo-500/30 bg-indigo-950/20 hover:border-indigo-400/50"
          : "border-white/8 bg-white/[0.02] hover:border-white/15"
      }`}
    >
      {project.highlight && (
        <span className="absolute top-4 right-4 text-[10px] font-mono uppercase tracking-widest text-indigo-400 border border-indigo-500/30 rounded-full px-2 py-0.5">
          Featured
        </span>
      )}

      <h3 className="text-base font-semibold text-white mb-2 pr-20">{project.title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed flex-1 mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono text-zinc-500 bg-white/5 rounded px-2 py-0.5"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
          >
            <GitHubIcon />
            Source
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-indigo-400 transition-colors"
          >
            <ExternalIcon />
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.highlight);
  const rest = projects.filter((p) => !p.highlight);

  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <p className="font-mono text-indigo-400 text-xs tracking-widest uppercase mb-3">
          03. Work
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">Projects</h2>
        <p className="text-zinc-500 mt-3 max-w-xl">
          Tools I built because I wanted to use them.
        </p>
      </div>

      {featured.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {featured.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-4">
          {rest.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}
