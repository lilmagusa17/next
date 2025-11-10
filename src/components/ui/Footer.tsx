import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-[var(--border)] bg-transparent py-8 text-sm text-[var(--muted)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between">
        <p className="text-[var(--muted)]">
          {year} Biblioteca digital - Construida con Next.js + Turbopack
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            className="font-medium text-[var(--foreground)]/70 transition hover:text-[var(--foreground)]"
            href="https://nextjs.org"
            rel="noreferrer"
            target="_blank"
          >
            Next.js
          </Link>
          <Link
            className="font-medium text-[var(--foreground)]/70 transition hover:text-[var(--foreground)]"
            href="https://daisyui.com"
            rel="noreferrer"
            target="_blank"
          >
            daisyUI
          </Link>
          <Link
            className="rounded-full border border-[var(--border)] px-3 py-1 font-medium text-[var(--foreground)] transition hover:border-[var(--accent)]"
            href="https://github.com/"
            rel="noreferrer"
            target="_blank"
          >
            Codigo fuente
          </Link>
        </div>
      </div>
    </footer>
  );
}
