"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-12">
      <section className="w-full max-w-lg text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-700 dark:text-amber-300">
          <AlertTriangle className="size-8" aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          No se pudo cargar esta página
        </h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Ha ocurrido un problema inesperado. Puedes volver a intentarlo o
          regresar al inicio.
        </p>
        {digest && (
          <p className="mt-3 text-sm text-muted-foreground">
            Referencia para soporte: <span className="font-mono">{digest}</span>
          </p>
        )}
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={retry} className="min-h-11">
            Reintentar
          </Button>
          <Button asChild variant="outline" className="min-h-11">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Volver al inicio
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
