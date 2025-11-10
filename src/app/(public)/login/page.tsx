import LoginCard from "@/components/ui/LoginCard";
import AppBreadcrumbs from "@/components/ui/AppBreadcrumbs";

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <AppBreadcrumbs
        items={[{ label: "Inicio", href: "/" }, { label: "Ingresar" }]}
      />
      <section className="mx-auto max-w-2xl space-y-4 text-center">
        <h1 className="text-3xl font-semibold text-[var(--foreground)]">
          Bienvenido de nuevo
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Accede con tus credenciales para continuar gestionando el catalogo.
        </p>
      </section>
      <div className="mx-auto flex max-w-2xl justify-center">
        <LoginCard />
      </div>
      <p className="text-center text-sm text-[var(--muted)]">
        No tienes cuenta?{" "}
        <a className="text-[var(--accent)] hover:text-[var(--accent)]/80" href="/register">
          Registrate aqui
        </a>
      </p>
    </div>
  );
}
