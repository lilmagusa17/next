import Link from "next/link";
import AppCard from "@/components/ui/AppCard";

const features = [
  {
    title: "Catalogo centralizado",
    description:
      "Organiza tus libros en un inventario unico con filtros inteligentes y seguimiento en tiempo real.",
    stat: "540+ libros",
  },
  {
    title: "Alertas inteligentes",
    description:
      "Recibe recordatorios cuando un ejemplar cambie de estado y manten al equipo sincronizado.",
    stat: "30% menos retrasos",
  },
  {
    title: "Experiencia movil",
    description:
      "Gestiona desde cualquier dispositivo con componentes pensados para pantallas pequenas.",
    stat: "100% responsive",
  },
  {
    title: "Privacidad primero",
    description:
      "Autenticacion segura con sesiones persistentes y controles de acceso por rol.",
    stat: "Encriptado AES-256",
  },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <AppCard innerClassName="bg-[var(--surface-muted)]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--accent)]">
              Plataforma 2025
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-[var(--foreground)] md:text-5xl">
              Administra tu biblioteca con una interfaz moderna y humana.
            </h1>
            <p className="text-lg text-[var(--muted)]">
              Consulta disponibilidad, registra prestamos y dale seguimiento a tu
              inventario editorial desde un solo lugar.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                href="/books"
              >
                Ver catalogo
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
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
                href="/login"
              >
                Ingresar
              </Link>
            </div>
          </div>
        </AppCard>
        <AppCard>
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                Metricas en vivo
              </p>
              <p className="text-4xl font-bold text-[var(--foreground)]">
                98% satisfaccion
              </p>
              <p className="text-sm text-[var(--muted)]">
                Los equipos reportan menos friccion al buscar material de
                referencia.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                Ultimas reservas
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)]">
                <li>- Clean Code - Entrega en curso</li>
                <li>- Designing Data-Intensive Apps - Disponible</li>
                <li>- El infinito en un junco - Nuevo ingreso</li>
              </ul>
            </div>
          </div>
        </AppCard>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {features.map((feature) => (
          <AppCard key={feature.title}>
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                {feature.stat}
              </p>
              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--muted)]">{feature.description}</p>
            </div>
          </AppCard>
        ))}
      </section>
    </div>
  );
}
