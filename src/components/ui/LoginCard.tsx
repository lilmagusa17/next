"use client";
import { useState, type FormEvent } from "react";
import AppCard from "./AppCard";
import { useAuthActions } from "@/store/authStore";

export default function LoginCard() {
  const { login } = useAuthActions();
  const [email, setEmail] = useState("leobusta@example.com");
  const [password, setPassword] = useState("Hola123456");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      window.location.href = "/books";
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Error al ingresar";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppCard className="max-w-lg">
      <div className="space-y-6">
        <header className="space-y-1">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Acceso seguro
          </p>
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">
            Ingresa a tu biblioteca
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Usa las credenciales que recibiste para continuar administrando los libros y
            seguimiento de inventario.
          </p>
        </header>
        <form
          className="space-y-4"
          onSubmit={onSubmit}
          data-cy="login-form"
        >
          <label className="block text-sm font-medium text-[var(--foreground)]">
            Correo electronico
            <input
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              placeholder="nombre@empresa.com"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="block text-sm font-medium text-[var(--foreground)]">
            Contrasena
            <input
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              type="password"
              placeholder="--------"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <button
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-base font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={loading}
            type="submit"
          >
            {loading ? "Ingresando..." : "Entrar"}
            {!loading && (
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
                  d="m9 6 6 6-6 6"
                />
              </svg>
            )}
          </button>
        </form>
      </div>
    </AppCard>
  );
}
