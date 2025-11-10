"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import SearchBar from "@/components/ui/SearchBar";
import AppCard from "@/components/ui/AppCard";
import AppBreadcrumbs from "@/components/ui/AppBreadcrumbs";
import EmptyState from "@/components/ui/EmptyState";
import Loading from "@/components/ui/Loading";
import BookCard from "@/components/data/BookCard";
import {
  listBooks,
  listAvailableBooks,
  listSoldBooks,
  listBooksByAuthor,
} from "@/services/bookService";
import type { Book } from "@/lib/types";

type StatusFilter = "all" | "available" | "sold" | "author";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [authorInput, setAuthorInput] = useState("");
  const [authorApplied, setAuthorApplied] = useState("");

  const fetchBooks = useCallback(
    async (filter: StatusFilter, authorValue?: string) => {
      setLoading(true);
      setError(null);
      try {
        let data: Book[] = [];
        switch (filter) {
          case "available":
            data = await listAvailableBooks();
            break;
          case "sold":
            data = await listSoldBooks();
            break;
          case "author":
            if (!authorValue) {
              data = [];
            } else {
              data = await listBooksByAuthor(authorValue);
            }
            break;
          case "all":
          default:
            data = await listBooks();
            break;
        }
        setBooks(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "No pudimos cargar los libros.";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (statusFilter === "author" && !authorApplied) {
      return;
    }
    fetchBooks(statusFilter, authorApplied);
  }, [statusFilter, authorApplied, fetchBooks]);

  const filtered = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    if (!normalized) return books;
    return books.filter((book) =>
      [book.title, book.author].some((field) =>
        field.toLowerCase().includes(normalized)
      )
    );
  }, [books, search]);

  const stats = useMemo(() => {
    const available = books.filter((book) => !book.isSold).length;
    return [
      { key: "total", label: "Inventario total", value: books.length || "-" },
      { key: "available", label: "Disponibles", value: available || "-" },
      { key: "results", label: "Resultados", value: filtered.length || "-" },
    ];
  }, [books, filtered]);

  const statusFilters: { label: string; value: StatusFilter }[] = [
    { label: "Todos", value: "all" },
    { label: "Disponibles", value: "available" },
    { label: "Vendidos", value: "sold" },
  ];

  function handleApplyAuthor() {
    if (!authorInput.trim()) return;
    const value = authorInput.trim();
    setAuthorApplied(value);
    setStatusFilter("author");
  }

  function handleClearFilters() {
    setAuthorInput("");
    setAuthorApplied("");
    setStatusFilter("all");
    setSearch("");
  }

  const isAuthorMode = statusFilter === "author" && !!authorApplied;

  return (
    <div className="space-y-6">
      <AppBreadcrumbs
        items={[{ label: "Inicio", href: "/" }, { label: "Libros" }]}
      />

      <AppCard innerClassName="bg-[var(--surface-muted)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--accent)]">
              Catalogo vivo
            </p>
            <h1 className="text-3xl font-semibold text-[var(--foreground)]">
              Gestiona tu biblioteca en segundos
            </h1>
            <p className="text-sm text-[var(--muted)]">
              Busca por titulo o autor y obten disponibilidad al instante.
            </p>
            {isAuthorMode && (
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                Autor filtrado: {authorApplied}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            {stats.map((stat) => (
              <div
                key={stat.key}
                className="text-right"
                data-cy={`stat-${stat.key}`}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  {stat.label}
                </p>
                <p
                  className="text-2xl font-bold text-[var(--foreground)]"
                  data-cy={`stat-${stat.key}-value`}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AppCard>
 
      <AppCard>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {statusFilters.map((filter) => (
              <button
                key={filter.value}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  statusFilter === filter.value
                    ? "bg-[var(--surface-muted)] text-[var(--foreground)]"
                    : "border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                }`}
                onClick={() => setStatusFilter(filter.value)}
                type="button"
                data-cy={`status-filter-${filter.value}`}
              >
                {filter.label}
              </button>
            ))}
            {isAuthorMode && (
              <span
                className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent)]"
                data-cy="author-filter-chip"
              >
                Autor exacto
              </span>
            )}
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <SearchBar
              className="flex-1"
              initialValue={search}
              onChange={(value) => setSearch(value)}
            />
            <div className="flex flex-1 flex-col gap-2 md:flex-row">
              <input
                className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                placeholder="Autor exacto (usa mayusculas y tildes exactos)"
                value={authorInput}
                onChange={(event) => setAuthorInput(event.target.value)}
                data-cy="author-filter-input"
              />
              <button
                className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!authorInput.trim()}
                onClick={handleApplyAuthor}
                type="button"
                data-cy="author-filter-apply"
              >
                Aplicar autor
              </button>
              <button
                className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-red-300 hover:text-red-500"
                onClick={handleClearFilters}
                type="button"
                data-cy="clear-filters"
              >
                Limpiar
              </button>
            </div>
          </div>
        </div>
      </AppCard>

      {loading && <Loading label="Cargando catalogo..." />}

      {!loading && error && (
        <EmptyState
          description={error}
          title="No pudimos cargar los libros"
          action={
            <button
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              onClick={() => fetchBooks(statusFilter, authorApplied)}
              type="button"
            >
              Reintentar
            </button>
          }
        />
      )}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          description="No encontramos resultados con los filtros aplicados."
          title="Sin resultados"
          action={
            <button
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              onClick={handleClearFilters}
              type="button"
            >
              Restablecer filtros
            </button>
          }
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
