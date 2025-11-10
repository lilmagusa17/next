import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export default function EmptyState({
  title = "Sin coincidencias",
  description = "Prueba con otro termino o limpia los filtros aplicados.",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-14 text-center text-sm text-[var(--muted)]",
        className
      )}
      data-cy="empty-state"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border)] bg-white text-[var(--accent)]">
        <svg
          aria-hidden
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 9.75v-1.5a2.25 2.25 0 0 1 2.25-2.25h4.5m-6.75 6.75h6.75m-6.75 3h6.75M6 21.75h12A2.25 2.25 0 0 0 20.25 19.5V4.5A2.25 2.25 0 0 0 18 2.25H9.621a2.25 2.25 0 0 0-1.59.66L4.41 6.531a2.25 2.25 0 0 0-.66 1.59V19.5A2.25 2.25 0 0 0 6 21.75Z"
          />
        </svg>
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          {title}
        </h3>
        <p className="mx-auto max-w-md">{description}</p>
      </div>
      {action}
    </div>
  );
}
