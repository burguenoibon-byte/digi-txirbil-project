"use client";

import { Logo } from "@/components/logo";
import { LogoutButton } from "@/components/logout-button";
import { cn } from "@/lib/utils";
import {
  Activity,
  Bot,
  ClipboardList,
  LayoutDashboard,
  Menu,
  PackageCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigationItems = [
  {
    href: "/protected",
    label: "Panel de control",
    icon: LayoutDashboard,
  },
  {
    href: "/protected/ordenes",
    label: "Órdenes de fabricación",
    icon: ClipboardList,
  },
  {
    href: "/protected/planta",
    label: "Partes e incidencias",
    icon: Activity,
  },
  {
    href: "/protected/calidad",
    label: "Calidad",
    icon: PackageCheck,
  },
  {
    href: "/protected/asistente",
    label: "Asistente IA",
    icon: Bot,
  },
];

export function ProtectedNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur md:hidden">
        <Link href="/protected" aria-label="TXIRBIL, panel de control">
          <Logo className="h-9 w-auto" />
        </Link>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg border border-border text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="navegacion-planta"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </header>

      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/45 md:hidden"
          aria-label="Cerrar menú"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        id="navegacion-planta"
        className={cn(
          "fixed bottom-0 left-0 top-16 z-50 flex w-72 max-w-[calc(100vw-1rem)] flex-col border-r border-border bg-background transition-transform duration-200 md:top-0 md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="hidden border-b border-border px-6 py-5 md:block">
          <Link href="/protected" aria-label="TXIRBIL, panel de control">
            <Logo className="h-10 w-auto" />
          </Link>
        </div>
        <nav
          aria-label="Navegación de planta"
          className="flex-1 space-y-1 overflow-y-auto p-4 md:pt-6"
        >
          {navigationItems.map(({ href, label, icon: Icon }) => {
            const isActive =
              pathname === href ||
              (href !== "/protected" && pathname.startsWith(`${href}/`));

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  isActive
                    ? "bg-primary/10 font-semibold text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-4">
          <LogoutButton />
        </div>
      </aside>
    </>
  );
}
