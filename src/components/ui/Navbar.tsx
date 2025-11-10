"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthUser, useAuthActions } from "@/store/authStore";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Inicio", requiresAuth: false },
  { href: "/books", label: "Libros", requiresAuth: false },
  { href: "/profile", label: "Perfil", requiresAuth: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const user = useAuthUser();
  const { logout } = useAuthActions();

  const items = navItems.filter(
    (item) => !item.requiresAuth || Boolean(user)
  );

  const avatarLabel =
    user?.name?.[0]?.toUpperCase() ??
    user?.email?.[0]?.toUpperCase() ??
    "U";

  return (
    <header className="sticky top-4 z-50">
      <div className="mx-auto w-full max-w-6xl px-4">
        <nav
          className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm text-[var(--foreground)] shadow-sm"
          data-cy="navbar"
        >
          <Link
            className="inline-flex items-center gap-2 text-base font-semibold tracking-tight"
            href="/"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-sm font-bold text-white">
              dY
            </span>
            Biblioteca
          </Link>
          <div className="flex items-center gap-1 overflow-x-auto">
            {items.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 font-medium text-[var(--muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",
                    active &&
                      "bg-[var(--surface-muted)] text-[var(--foreground)]"
                  )}
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <div className="hidden text-right text-xs font-medium text-[var(--muted)] md:block">
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    {user.name}
                  </p>
                  <p>{user.email}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-muted)] font-semibold text-[var(--foreground)]">
                  {avatarLabel}
                </div>
                <button
                  className="rounded-full border border-[var(--border)] px-4 py-2 font-semibold text-[var(--foreground)] transition hover:border-red-300 hover:text-red-500"
                  onClick={logout}
                  type="button"
                >
                  Salir
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  className="rounded-full border border-[var(--border)] px-4 py-2 font-semibold text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                  href="/register"
                >
                  Crear cuenta
                </Link>
                <Link
                  className="rounded-full bg-[var(--accent)] px-4 py-2 font-semibold text-white transition hover:brightness-110"
                  href="/login"
                >
                  Ingresar
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
