"use client";
import { useState, type FormEvent } from "react";
import AppCard from "./AppCard";
import { registerUser } from "@/services/authService";

type FormState = {
  name: string;
  email: string;
  password: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  password: "",
};

export default function RegisterCard() {
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  function handleChange(
    field: keyof FormState,
    value: string
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
    if (success) setSuccess(false);
  }

  function getValidationMessage(values: FormState): string | null {
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedPassword = values.password.trim();

    if (trimmedName.length < 3) {
      return "El nombre debe tener al menos 3 caracteres.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      return "Ingresa un correo valido (ej. usuario@dominio.com).";
    }

    if (trimmedPassword.length < 10) {
      return "La contrasena debe tener minimo 10 caracteres.";
    }

    return null;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationMessage = getValidationMessage(form);
    if (validationMessage) {
      setError(validationMessage);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      setSuccess(true);
      setForm(initialState);
      setTimeout(() => {
        window.location.href = "/login";
      }, 800);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No pudimos registrar el usuario.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppCard className="max-w-xl">
      <div className="space-y-6">
        <header className="space-y-1">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Alta de usuario
          </p>
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">
            Crea una cuenta para la biblioteca
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Todos los campos son obligatorios. Usa una contrasena de minimo 10
            caracteres.
          </p>
        </header>
        <form
          className="space-y-4"
          onSubmit={onSubmit}
          data-cy="register-form"
        >
          <label className="block text-sm font-medium text-[var(--foreground)]">
            Nombre completo
            <input
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              placeholder="Ana Gonzalez"
              required
              minLength={3}
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
            />
          </label>
          <label className="block text-sm font-medium text-[var(--foreground)]">
            Correo
            <input
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              placeholder="correo@empresa.com"
              type="email"
              required
              value={form.email}
              onChange={(event) => handleChange("email", event.target.value)}
            />
          </label>
          <label className="block text-sm font-medium text-[var(--foreground)]">
            Contrasena
            <input
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              placeholder="Minimo 10 caracteres"
              type="password"
              required
              minLength={10}
              value={form.password}
              onChange={(event) => handleChange("password", event.target.value)}
            />
          </label>
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          {success && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-600">
              Usuario creado. Redirigiendo a login...
            </div>
          )}
          <button
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-base font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={loading}
            type="submit"
          >
            {loading ? "Registrando..." : "Crear cuenta"}
          </button>
          <p className="text-center text-sm text-[var(--muted)]">
            Ya tienes acceso?{" "}
            <a className="text-[var(--accent)] hover:text-[var(--accent)]/80" href="/login">
              Ingresa aqui
            </a>
          </p>
        </form>
      </div>
    </AppCard>
  );
}
