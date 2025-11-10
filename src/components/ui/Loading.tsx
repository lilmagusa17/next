type LoadingProps = {
  label?: string;
};

export default function Loading({
  label = "Cargando informacion...",
}: LoadingProps) {
  return (
    <div
      className="flex flex-col items-center gap-4 py-16 text-sm text-[var(--muted)]"
      data-cy="loading-state"
    >
      <span
        aria-hidden
        className="h-12 w-12 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent"
      />
      <p>{label}</p>
    </div>
  );
}
