"use client";
import { useEffect, useState } from "react";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  onChange: (q: string) => void;
  placeholder?: string;
  className?: string;
  initialValue?: string;
};

export default function SearchBar({
  onChange,
  placeholder = "Buscar por titulo, autor o etiqueta",
  className,
  initialValue = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialValue);
  const debounced = useDebounce(query, 350);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  useEffect(() => {
    onChange(debounced);
  }, [debounced, onChange]);

  return (
    <label
      className={cn(
        "group relative flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--foreground)] shadow-sm transition focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent)]/20",
        className
      )}
      data-cy="searchbar"
    >
      <svg
        aria-hidden
        className="h-5 w-5 text-[var(--muted)] transition group-focus-within:text-[var(--accent)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m21 21-4.35-4.35m1.6-5.4a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
        />
      </svg>
      <input
        className="w-full bg-transparent text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none"
        placeholder={placeholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        type="search"
      />
    </label>
  );
}
