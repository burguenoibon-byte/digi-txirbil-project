import { EnvVarWarning } from "@/components/env-var-warning";
import { Logo } from "@/components/logo";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="w-full border-b border-border bg-background/90 backdrop-blur">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link href="/" aria-label="TXIRBIL Planta 4.0, inicio">
          <Logo className="h-10 w-auto" />
        </Link>
        <div className="flex items-center gap-3">
          {!hasEnvVars && <EnvVarWarning />}
          <Link
            href="/auth/login"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 dark:text-slate-950"
          >
            Acceso a planta
          </Link>
        </div>
      </nav>
    </header>
  );
}
