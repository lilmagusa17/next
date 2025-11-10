import Link from "next/link";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function AppBreadcrumbs({
  items,
  className,
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="breadcrumbs"
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--muted)] shadow-sm",
        className
      )}
      data-cy="breadcrumbs"
    >
      {items.map((item, index) => (
        <Fragment key={`${item.label}-${index}`}>
          {item.href ? (
            <Link
              className={cn(
                "font-medium text-[var(--foreground)] transition hover:text-[var(--accent)]",
                index === items.length - 1 &&
                  "pointer-events-none text-[var(--muted)] opacity-80"
              )}
              href={item.href}
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-[var(--muted)]">{item.label}</span>
          )}
          {index < items.length - 1 && (
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-[var(--border)]"
            />
          )}
        </Fragment>
      ))}
    </nav>
  );
}
