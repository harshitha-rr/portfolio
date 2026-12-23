import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
      <div
        className="rounded-2xl border border-white/8 p-10 sm:p-14 text-center"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(99,102,241,0.08), transparent)",
        }}
      >
        <p className="font-mono text-indigo-400 text-xs tracking-widest uppercase mb-4">
          05. Let&apos;s Talk
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Get In Touch
        </h2>
        <p className="text-zinc-400 max-w-md mx-auto mb-8 leading-relaxed">
          I&apos;m actively seeking full-time SWE and ML engineering roles starting
          Summer 2027. If you&apos;re hiring or just want to connect, I&apos;d love to hear
          from you.
        </p>
        <a
          href={`mailto:${personal.email}`}
          className="inline-block px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
        >
          {personal.email}
        </a>

        <div className="flex justify-center gap-6 mt-10">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
