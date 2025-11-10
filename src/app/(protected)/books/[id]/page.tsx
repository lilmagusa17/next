"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AppBreadcrumbs from "@/components/ui/AppBreadcrumbs";
import AppCard from "@/components/ui/AppCard";
import Loading from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import { getBook } from "@/services/bookService";
import type { Book } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await getBook(id);
        setBook(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Libro no disponible.";
        setError(message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return (
    <div className="space-y-6">
      <AppBreadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Libros", href: "/books" },
          { label: book?.title ?? "Detalle" },
        ]}
      />

      {loading && <Loading label="Cargando libro..." />}

      {!loading && error && (
        <EmptyState
          description={error}
          title="No encontramos este libro"
          action={
            <Link
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              href="/books"
            >
              Volver al catalogo
            </Link>
          }
        />
      )}

      {!loading && !error && book && (
        <AppCard>
          <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  #{book.id}
                </p>
                <h1 className="text-4xl font-bold text-[var(--foreground)]">
                  {book.title}
                </h1>
                <p className="text-lg text-[var(--muted)]">{book.author}</p>
              </div>
              <span
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                  book.isSold
                    ? "border-rose-200 bg-rose-50 text-rose-700"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                }`}
              >
                {book.isSold ? "Reservado" : "Disponible"}
              </span>
            </div>

            <dl className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
                <dt className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  Precio de referencia
                </dt>
                <dd className="text-3xl font-bold text-[var(--foreground)]">
                  {formatCurrency(book.price)}
                </dd>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
                <dt className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  Estado del ejemplar
                </dt>
                <dd className="text-lg text-[var(--muted)]">
                  {book.isSold
                    ? "Este libro ya fue asignado o vendido."
                    : "Disponible para reserva inmediata."}
                </dd>
              </div>
            </dl>

            <div className="rounded-3xl border border-[var(--border)] bg-white p-5">
              <h2 className="text-sm uppercase tracking-[0.4em] text-[var(--muted)]">
                Proximos pasos
              </h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Confirma existencia fisica en almacen, registra al solicitante y
                actualiza el estado desde el modulo de inventario.
              </p>
            </div>
          </div>
        </AppCard>
      )}
    </div>
  );
}
