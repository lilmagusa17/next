"use client";
import AppCard from "@/components/ui/AppCard";
import AppBreadcrumbs from "@/components/ui/AppBreadcrumbs";
import EmptyState from "@/components/ui/EmptyState";
import { useAuthUser } from "@/store/authStore";

export default function ProfilePage() {
  const user = useAuthUser();

  if (!user) {
    return (
      <EmptyState
        title="Sesion expirada"
        description="Vuelve a iniciar sesion para acceder a tu perfil."
      />
    );
  }

  return (
    <div className="space-y-6">
      <AppBreadcrumbs
        items={[{ label: "Inicio", href: "/" }, { label: "Perfil" }]}
      />
      <AppCard>
        <div className="space-y-6">
          <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[var(--accent)]">
                Perfil
              </p>
              <h1 className="text-3xl font-semibold text-[var(--foreground)]">
                {user.name}
              </h1>
              <p className="text-sm text-[var(--muted)]">{user.email}</p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-white px-6 py-3 text-right text-sm">
              <p className="text-[var(--muted)]">Rol</p>
              <p className="font-semibold text-[var(--foreground)]">Administrador</p>
            </div>
          </header>

          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                Ultimo acceso
              </p>
              <p className="mt-2 text-lg text-[var(--foreground)]">
                {new Date().toLocaleDateString("es-CO", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                Sesiones activas
              </p>
              <p className="mt-2 text-lg text-[var(--foreground)]">
                1 dispositivo
              </p>
            </div>
          </section>
        </div>
      </AppCard>
    </div>
  );
}
