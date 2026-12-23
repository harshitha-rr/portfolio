import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-zinc-600">
          Built with Next.js + Tailwind CSS
        </p>
        <p className="font-mono text-xs text-zinc-600">
          {personal.name} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
