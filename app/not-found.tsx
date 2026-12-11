import { Button } from "@/components/ui/button";
import { ArrowLeft, SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-12">
      <section className="w-full max-w-lg text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
          <SearchX className="size-8" aria-hidden="true" />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          No encontramos esta página
        </h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Puede que el enlace esté mal escrito o que la página ya no exista.
          Vuelve al inicio para continuar.
        </p>
        <Button asChild className="mt-7 min-h-11">
          <Link href="/">
            <ArrowLeft aria-hidden="true" />
            Volver al inicio
          </Link>
        </Button>
      </section>
    </main>
  );
}
