import AppBreadcrumbs from "@/components/ui/AppBreadcrumbs";
import RegisterCard from "@/components/ui/RegisterCard";

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <AppBreadcrumbs
        items={[{ label: "Inicio", href: "/" }, { label: "Registrar" }]}
      />
      <section className="mx-auto max-w-2xl space-y-4 text-center">
        <h1 className="text-3xl font-semibold text-[var(--foreground)]">
          Crea una cuenta nueva
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Necesitas nombre, correo corporativo y una contrasena segura.
        </p>
      </section>
      <div className="mx-auto flex max-w-2xl justify-center">
        <RegisterCard />
      </div>
    </div>
  );
}
