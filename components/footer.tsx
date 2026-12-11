import { Logo } from "@/components/logo";
import { ThemeSwitcher } from "@/components/theme-switcher";
import Link from "next/link";

const legalLinks = [
  { href: "/legal/aviso-legal", label: "Aviso legal" },
  { href: "/legal/privacidad", label: "Política de privacidad" },
  { href: "/legal/cookies", label: "Política de cookies" },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <Link href="/" aria-label="TXIRBIL Planta 4.0, inicio">
            <Logo className="h-9 w-auto" />
          </Link>
          <p className="mt-2 text-xs text-muted-foreground">
            Empresa ficticia con fines educativos.
          </p>
        </div>
        <nav aria-label="Información legal">
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-5">
            {legalLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Tema</span>
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
