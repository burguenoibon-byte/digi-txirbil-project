import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";

export default function PrivacidadPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Política de privacidad
        </h1>
        <p className="mt-4 text-muted-foreground">
          Contenido pendiente de redactar.
        </p>
      </main>
      <Footer />
    </div>
  );
}
