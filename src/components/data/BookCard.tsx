import Link from "next/link";
import AppCard from "@/components/ui/AppCard";
import type { Book } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

type BookCardProps = {
  book: Book;
  className?: string;
};

export default function BookCard({ book, className }: BookCardProps) {
  const statusClasses = book.isSold
    ? "border-rose-200 bg-rose-50 text-rose-700"
    : "border-emerald-200 bg-emerald-50 text-emerald-700";

  return (
    <AppCard className={className}>
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              #{book.id.slice(0, 4)}
            </p>
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              {book.title}
            </h3>
            <p className="text-sm text-[var(--muted)]">{book.author}</p>
          </div>
          <span
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide",
              statusClasses
            )}
          >
            {book.isSold ? "Vendido" : "Disponible"}
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-4 text-sm text-[var(--muted)]">
          <div>
            <dt className="text-xs uppercase tracking-widest text-[var(--muted)]">
              Precio
            </dt>
            <dd className="text-lg font-semibold text-[var(--foreground)]">
              {formatCurrency(book.price)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-[var(--muted)]">
              Estado
            </dt>
            <dd className="font-medium text-[var(--foreground)]">
              {book.isSold ? "Reservado" : "En inventario"}
            </dd>
          </div>
        </dl>
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-[var(--muted)]">
            Ultima actualizacion hace un momento
          </p>
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            href={`/books/${book.id}`}
          >
            Ver detalle
            <svg
              aria-hidden
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 6h9m0 0v9m0-9-9 9"
              />
            </svg>
          </Link>
        </div>
      </div>
    </AppCard>
  );
}
